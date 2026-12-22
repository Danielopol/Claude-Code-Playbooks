/**
 * Append-only JSONL storage with resume support.
 *
 * A full crawl runs for hours and will get interrupted — rate limits, network
 * drops, Ctrl-C, laptop sleep. Everything here is designed so re-running a
 * stage picks up where it left off instead of re-fetching from zero:
 *   - records append immediately (no in-memory buffer to lose)
 *   - each stage records which units it has already completed
 *   - re-running skips completed units and dedupes on write
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.join(here, '..', 'data');

fs.mkdirSync(DATA_DIR, { recursive: true });

export function dataPath(name) {
  return path.join(DATA_DIR, name);
}

/**
 * Count newline bytes in a file without ever materializing it as one JS
 * string. `fs.readFileSync(file, 'utf8')` throws `ERR_STRING_TOO_LONG` once a
 * file exceeds V8's ~512MB string-length ceiling — a real limit this pipeline
 * hits, since corpus.jsonl crosses it well before the crawl is done. Reading
 * in fixed-size chunks via readSync keeps peak memory at one buffer's worth
 * regardless of file size.
 */
function countLinesSync(filePath) {
  let fd;
  try {
    fd = fs.openSync(filePath, 'r');
  } catch {
    return 0;
  }
  const CHUNK = 8 * 1024 * 1024;
  const buf = Buffer.alloc(CHUNK);
  let lines = 0;
  let sawAnyBytes = false;
  let endedWithNewline = true;
  try {
    let bytesRead;
    while ((bytesRead = fs.readSync(fd, buf, 0, CHUNK, null)) > 0) {
      sawAnyBytes = true;
      for (let i = 0; i < bytesRead; i++) {
        if (buf[i] === 0x0a) lines++;
      }
      endedWithNewline = buf[bytesRead - 1] === 0x0a;
    }
  } finally {
    fs.closeSync(fd);
  }
  // A final line with no trailing newline (interrupted write) still counts.
  if (sawAnyBytes && !endedWithNewline) lines++;
  return lines;
}

/**
 * Append-only JSONL writer that refuses to write a duplicate key twice.
 *
 * `resumeScan: false` skips rebuilding the dedup Set from the existing file
 * on startup — use this for stores where a *repo-level* checkpoint already
 * makes cross-run duplicates structurally impossible (see harvest.mjs's
 * corpus store): rescanning would otherwise mean reading and JSON-parsing
 * the entire file, full `content` fields included, on every single relaunch
 * of a long batched run — and once the file crosses V8's string-length
 * ceiling, that scan doesn't just get slow, it throws unconditionally.
 * `this.seen` still starts fresh and still catches any duplicate added
 * *within* the current process's lifetime; `size` falls back to a cheap
 * byte-level line count so reporting stays accurate across the skipped scan.
 */
export class JsonlStore {
  constructor(filename, keyFn, { resumeScan = true } = {}) {
    this.file = dataPath(filename);
    this.keyFn = keyFn;
    this.seen = new Set();
    this.added = 0;
    this.duplicates = 0;
    this.resumeScan = resumeScan;
    this.existingCount = 0;

    if (resumeScan) {
      if (fs.existsSync(this.file)) {
        const text = fs.readFileSync(this.file, 'utf8');
        for (const line of text.split('\n')) {
          if (!line.trim()) continue;
          try {
            this.seen.add(this.keyFn(JSON.parse(line)));
          } catch {
            // Truncated final line from an interrupted write — ignore it.
          }
        }
      }
    } else {
      this.existingCount = countLinesSync(this.file);
    }
    this.fd = fs.openSync(this.file, 'a');
  }

  has(record) {
    return this.seen.has(this.keyFn(record));
  }

  /** Returns true if written, false if it was a duplicate seen THIS run. */
  add(record) {
    const key = this.keyFn(record);
    if (this.seen.has(key)) {
      this.duplicates++;
      return false;
    }
    this.seen.add(key);
    fs.writeSync(this.fd, `${JSON.stringify(record)}\n`);
    this.added++;
    return true;
  }

  addMany(records) {
    let n = 0;
    for (const r of records) if (this.add(r)) n++;
    return n;
  }

  get size() {
    return this.resumeScan ? this.seen.size : this.existingCount + this.added;
  }

  close() {
    try {
      fs.closeSync(this.fd);
    } catch {
      /* already closed */
    }
  }
}

/**
 * Read a JSONL file as an array of parsed records, one file-sized buffer
 * chunk at a time — never as a single string. `readFileSync(file, 'utf8')`
 * throws `ERR_STRING_TOO_LONG` once the file exceeds V8's ~512MB string
 * ceiling, and corpus.jsonl in this pipeline crosses that well before a full
 * crawl finishes, so this needs to work at any size, not just today's.
 *
 * Line boundaries are found by scanning raw bytes for 0x0A (newline) — safe
 * because UTF-8 continuation bytes are always >= 0x80, so 0x0A can never
 * appear inside a multi-byte character. Only complete, byte-aligned lines
 * are ever decoded to a string; a line split across a chunk boundary is
 * carried forward as a Buffer (not a string) and completed on the next read,
 * so no multi-byte character can be corrupted by where the chunk happened
 * to end.
 */
/**
 * Yield parsed records one at a time instead of collecting them into an
 * array. Use this over `readJsonl` for any file where holding every record
 * (corpus.jsonl records carry full file `content`) in memory simultaneously
 * is itself the problem, independent of how the file is read — a report over
 * a million-plus records is exactly that case. Caller must extract whatever
 * it needs per record and let it be GC'd before pulling the next one; keeping
 * a reference to every yielded object defeats the whole point.
 */
export function* iterJsonl(filename) {
  const file = dataPath(filename);
  if (!fs.existsSync(file)) return;

  const CHUNK = 16 * 1024 * 1024;
  const readBuf = Buffer.alloc(CHUNK);
  let carry = Buffer.alloc(0);

  const tryParse = (lineBuf) => {
    if (!lineBuf.length) return undefined;
    try {
      return JSON.parse(lineBuf.toString('utf8'));
    } catch {
      return undefined; // truncated final line from an interrupted write
    }
  };

  let fd;
  try {
    fd = fs.openSync(file, 'r');
  } catch {
    return;
  }

  try {
    let bytesRead;
    while ((bytesRead = fs.readSync(fd, readBuf, 0, CHUNK, null)) > 0) {
      const chunk = carry.length
        ? Buffer.concat([carry, readBuf.subarray(0, bytesRead)])
        : Buffer.from(readBuf.subarray(0, bytesRead));

      let start = 0;
      let nl;
      while ((nl = chunk.indexOf(0x0a, start)) !== -1) {
        const rec = tryParse(chunk.subarray(start, nl));
        if (rec !== undefined) yield rec;
        start = nl + 1;
      }
      carry = chunk.subarray(start); // leftover partial line, byte-aligned
    }
    const last = tryParse(carry);
    if (last !== undefined) yield last;
  } finally {
    fs.closeSync(fd);
  }
}

/**
 * Read a JSONL file as an array of parsed records, one file-sized buffer
 * chunk at a time — never as a single string. `readFileSync(file, 'utf8')`
 * throws `ERR_STRING_TOO_LONG` once the file exceeds V8's ~512MB string
 * ceiling, and corpus.jsonl in this pipeline crosses that well before a full
 * crawl finishes, so this needs to work at any size, not just today's.
 *
 * This still materializes every record in memory at once via the returned
 * array — fine for repos.jsonl (metadata only, no content) but NOT for
 * corpus.jsonl at scale (full file content per record). Use `iterJsonl` for
 * anything that needs to process corpus.jsonl without holding it all at once.
 */
export function readJsonl(filename) {
  return [...iterJsonl(filename)];
}

/**
 * Tracks which work units a stage has finished, so an interrupted run doesn't
 * redo them. Flushed on every mark — losing progress costs more than the write.
 */
export class Checkpoint {
  constructor(filename) {
    this.file = dataPath(filename);
    this.done = new Set();
    if (fs.existsSync(this.file)) {
      for (const line of fs.readFileSync(this.file, 'utf8').split('\n')) {
        if (line.trim()) this.done.add(line.trim());
      }
    }
    this.fd = fs.openSync(this.file, 'a');
  }

  has(id) {
    return this.done.has(id);
  }

  mark(id) {
    if (this.done.has(id)) return;
    this.done.add(id);
    fs.writeSync(this.fd, `${id}\n`);
  }

  get size() {
    return this.done.size;
  }

  close() {
    try {
      fs.closeSync(this.fd);
    } catch {
      /* already closed */
    }
  }
}

/** Single-line progress output that doesn't flood a long-running log. */
export function progress(label, current, total, extra = '') {
  const pct = total ? ((current / total) * 100).toFixed(1) : '0.0';
  const line = `  ${label}: ${current}/${total} (${pct}%) ${extra}`.padEnd(100);
  if (process.stdout.isTTY) {
    process.stdout.write(`\r${line}`);
  } else if (current % 100 === 0 || current === total) {
    console.log(line.trim());
  }
}

export function endProgress() {
  if (process.stdout.isTTY) process.stdout.write('\n');
}
