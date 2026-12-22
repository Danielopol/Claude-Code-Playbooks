#!/usr/bin/env node
/**
 * Stage 3 — corpus report.
 *
 * Answers the only question that matters after a crawl: how many *usable,
 * distinct* playbooks did we actually get, as opposed to raw file count?
 *
 * Raw counts are wildly misleading here. This ecosystem is built on copying:
 * forks, vendored skill directories, and awesome-list mirrors mean the same
 * SKILL.md can appear in dozens of repos. Near-duplicate detection via MinHash
 * is what turns "1,046,395 files" into a real number.
 *
 * Three phases, each memory-bounded independently of corpus size:
 *
 *   Phase A (cached to data/summaries.jsonl): stream corpus.jsonl once, hash
 *   + MinHash-sign every record, keep only that plus a few scalar fields.
 *   Content is never retained past the iteration that computed it. This is
 *   the CPU-bound phase — on the full crawl (1,046,395 files, 8.35GB) it took
 *   ~83 minutes. It is cached specifically so that phase B/C can be re-run or
 *   re-tuned (different --threshold, a banding bug fix) in seconds instead of
 *   paying that cost again. Pass --recompute to force it to redo anyway.
 *
 *   Phase B: LSH banding + union-find clustering over the cached summaries.
 *   Bucketing uses a single Map<bandKey, lastIndex> rather than
 *   Map<bandKey, index[]> — the array form is what actually crashed the first
 *   production run: for records that share no near-duplicate, LSH puts nearly
 *   every one in its own singleton bucket, and at ~763k exact-unique records
 *   x 24 bands that's on the order of 18M short-lived arrays, which is what
 *   exhausted the heap. Keeping only the last-seen index per key and unioning
 *   immediately on each new collision costs O(1) memory per key instead.
 *
 *   Phase C (--write-unique only): re-stream corpus.jsonl a second time,
 *   write out full records for exactly the keys that survived phase B's
 *   dedup + filters.
 *
 * Usage:
 *   node scripts/pipeline/report.mjs
 *   node scripts/pipeline/report.mjs --write-unique
 *   node scripts/pipeline/report.mjs --threshold 0.90   # reuses the cache
 *   node scripts/pipeline/report.mjs --recompute        # ignore the cache
 */
import crypto from 'crypto';
import fs from 'fs';
import { iterJsonl, readJsonl, dataPath } from './lib/store.mjs';

const args = process.argv.slice(2);
const WRITE_UNIQUE = args.includes('--write-unique');
const RECOMPUTE = args.includes('--recompute');

/**
 * Jaccard similarity above which two documents are treated as the same
 * playbook. This is the single most consequential knob in the pipeline —
 * it decides how many playbooks you actually end up with.
 *
 * Skills in this ecosystem share heavy structural boilerplate ("## Your Role",
 * "## Workflow", "## Output Format"), so two documents on genuinely different
 * subjects can still score 0.7+ on shingle overlap. Lower = fewer, more
 * distinct playbooks. Higher = more playbooks, more near-identical pages.
 *
 *   0.70  aggressive — collapses same-shape docs on different topics
 *   0.85  balanced (default) — collapses real copies, keeps distinct topics
 *   0.95  conservative — near-exact matches only
 *
 * Since thin near-duplicate pages are exactly what scaled-content penalties
 * target, err toward collapsing rather than keeping.
 */
const THRESHOLD = (() => {
  const i = args.indexOf('--threshold');
  const v = i >= 0 && args[i + 1] ? Number(args[i + 1]) : 0.85;
  return Number.isFinite(v) && v > 0 && v <= 1 ? v : 0.85;
})();

// --- MinHash / LSH ---------------------------------------------------------
// Exact-hash dedupe only catches byte-identical copies. Most duplication in
// this corpus is *near* — a copied skill with the project name swapped, or a
// reformatted fork. MinHash estimates Jaccard similarity in linear time; LSH
// banding avoids the O(n^2) all-pairs comparison that would be hopeless here.

const NUM_HASHES = 96;
const BANDS = 24; // 24 bands x 4 rows => catches pairs at ~0.7 similarity
const ROWS = NUM_HASHES / BANDS;

const SEEDS = Array.from({ length: NUM_HASHES }, (_, i) => i * 2654435761 + 1);

function shingles(text, k = 6) {
  const words = text
    .toLowerCase()
    .replace(/```[\s\S]*?```/g, ' ') // code fences vary too much to be signal
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const out = new Set();
  for (let i = 0; i + k <= words.length; i++) {
    out.add(words.slice(i, i + k).join(' '));
  }
  return out;
}

function hash32(str, seed) {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function minhash(shingleSet) {
  const sig = new Uint32Array(NUM_HASHES).fill(0xffffffff);
  for (const sh of shingleSet) {
    for (let i = 0; i < NUM_HASHES; i++) {
      const h = hash32(sh, SEEDS[i]);
      if (h < sig[i]) sig[i] = h;
    }
  }
  return sig;
}

function jaccardFromSig(a, b) {
  let same = 0;
  for (let i = 0; i < NUM_HASHES; i++) if (a[i] === b[i]) same++;
  return same / NUM_HASHES;
}

function bandKeys(sig) {
  const keys = [];
  for (let b = 0; b < BANDS; b++) {
    const slice = Array.from(sig.slice(b * ROWS, (b + 1) * ROWS)).join(',');
    keys.push(`${b}:${crypto.createHash('md5').update(slice).digest('hex').slice(0, 16)}`);
  }
  return keys;
}

// ---------------------------------------------------------------------------

function pct(n, total) {
  return total ? `${((n / total) * 100).toFixed(1)}%` : '0%';
}

function table(title, counts, total) {
  console.log(`\n${title}`);
  const rows = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const width = Math.max(...rows.map(([k]) => k.length), 4);
  for (const [k, v] of rows) {
    console.log(`  ${k.padEnd(width)}  ${String(v).padStart(7)}  ${pct(v, total).padStart(7)}`);
  }
}

// --- Phase A: hash + sign, cached ------------------------------------------

function computeSummaries() {
  const byKind = {};
  const byLicense = {};
  const byConfidence = {};
  const harvestedRepos = new Set();
  const summaries = [];
  let totalFiles = 0;

  const cacheFile = dataPath('summaries.jsonl');
  const cacheFd = fs.openSync(cacheFile, 'w'); // truncate — this is a full recompute

  process.stdout.write('  phase A: hashing corpus...');
  for (const c of iterJsonl('corpus.jsonl')) {
    totalFiles++;
    harvestedRepos.add(c.repo);
    byKind[c.kind] = (byKind[c.kind] ?? 0) + 1;
    byLicense[c.license ?? 'NONE'] = (byLicense[c.license ?? 'NONE'] ?? 0) + 1;
    byConfidence[c.confidence ?? 'high'] = (byConfidence[c.confidence ?? 'high'] ?? 0) + 1;

    const hash = crypto.createHash('sha1').update(c.content.trim()).digest('hex');
    const sig = minhash(shingles(c.content));
    // `c` (and c.content) fall out of scope at the next loop iteration —
    // nothing below retains a reference to it.

    const summary = {
      key: `${c.repo}@${c.path}`,
      repo: c.repo,
      bytes: c.bytes,
      stars: c.stars ?? 0,
      license: c.license,
      permissive: c.permissive,
      hash,
      sig, // Uint32Array in memory; serialized as a plain array below
    };
    summaries.push(summary);
    fs.writeSync(
      cacheFd,
      `${JSON.stringify({ ...summary, sig: Array.from(sig) })}\n`
    );

    if (totalFiles % 50000 === 0) {
      process.stdout.write(`\r  phase A: hashing corpus... ${totalFiles.toLocaleString()}`);
    }
  }
  fs.closeSync(cacheFd);
  console.log(`\r  phase A: hashed ${totalFiles.toLocaleString()} files                    `);

  return { summaries, byKind, byLicense, byConfidence, harvestedRepos, totalFiles, fromCache: false };
}

function loadSummariesFromCache() {
  process.stdout.write('  phase A: loading cached summaries...');
  const summaries = [];
  const byKind = {}; // not recoverable from the cache — reported as unavailable
  const byLicense = {};
  const byConfidence = {};
  const harvestedRepos = new Set();
  let totalFiles = 0;

  for (const s of iterJsonl('summaries.jsonl')) {
    totalFiles++;
    harvestedRepos.add(s.repo);
    byLicense[s.license ?? 'NONE'] = (byLicense[s.license ?? 'NONE'] ?? 0) + 1;
    summaries.push({ ...s, sig: Uint32Array.from(s.sig) });
  }
  console.log(`\r  phase A: loaded ${totalFiles.toLocaleString()} cached summaries          `);

  return { summaries, byKind, byLicense, byConfidence, harvestedRepos, totalFiles, fromCache: true };
}

function main() {
  const started = Date.now();
  const corpusFile = dataPath('corpus.jsonl');
  if (!fs.existsSync(corpusFile)) {
    console.error('data/corpus.jsonl is empty. Run discover.mjs then harvest.mjs first.');
    process.exit(1);
  }

  const repos = [...readJsonl('repos.jsonl'), ...readJsonl('repos-extra.jsonl')];
  console.log('=== Corpus report ===\n');
  console.log(`  repos discovered : ${new Set(repos.map((r) => r.full_name.toLowerCase())).size}`);

  const cacheExists = fs.existsSync(dataPath('summaries.jsonl'));
  const { summaries, byKind, byLicense, byConfidence, harvestedRepos, totalFiles, fromCache } =
    !RECOMPUTE && cacheExists ? loadSummariesFromCache() : computeSummaries();

  console.log(`  repos harvested  : ${harvestedRepos.size}`);
  console.log(`  files harvested  : ${totalFiles}`);
  if (fromCache) {
    console.log('  (kind/confidence breakdown unavailable from cache — re-run with --recompute for those)');
    table('By license', byLicense, totalFiles);
  } else {
    table('By artifact kind', byKind, totalFiles);
    table('By license', byLicense, totalFiles);
    table('By match confidence', byConfidence, totalFiles);
  }

  // --- exact dedupe ---------------------------------------------------------
  const byHash = new Map();
  for (const s of summaries) {
    if (!byHash.has(s.hash)) byHash.set(s.hash, []);
    byHash.get(s.hash).push(s);
  }
  const exactUnique = byHash.size;
  console.log(`\nExact duplicates`);
  console.log(`  distinct contents : ${exactUnique}`);
  console.log(`  redundant copies  : ${totalFiles - exactUnique} (${pct(totalFiles - exactUnique, totalFiles)})`);

  const exactReps = [...byHash.values()].map((group) =>
    group.reduce((best, s) => (s.stars > best.stars ? s : best))
  );
  byHash.clear();

  // --- near-duplicate dedupe: chain-based LSH, O(1) memory per band key ----
  console.log(`\nNear-duplicates (MinHash, ${THRESHOLD} Jaccard)`);

  const parent = exactReps.map((_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) parent[x] = parent[(x = parent[x])];
    return x;
  };
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[rb] = ra;
  };

  // Map<bandKey, lastIndexSeenWithThisKey>. On a new collision, compare
  // against just that one prior record and union if similar, then overwrite
  // the entry with the current index. This forms a chain (A-B, B-C, C-D...)
  // rather than a complete graph per bucket — sufficient for union-find,
  // since only connectivity matters, not exhaustive pairwise verification.
  // Unlike the array-based version, a bucket of any size costs O(1) extra
  // memory (one scalar), so the old "buckets over 400 are noise" cap is gone
  // — large buckets are now cheap instead of dangerous.
  const lastSeen = new Map();
  let comparisons = 0;

  exactReps.forEach((s, i) => {
    for (const key of bandKeys(s.sig)) {
      const prev = lastSeen.get(key);
      if (prev !== undefined) {
        comparisons++;
        if (jaccardFromSig(exactReps[prev].sig, s.sig) >= THRESHOLD) union(prev, i);
      }
      lastSeen.set(key, i);
    }
    if (i % 100000 === 0 && i > 0) {
      process.stdout.write(`\r  clustering... ${i.toLocaleString()}/${exactReps.length.toLocaleString()}`);
    }
  });
  lastSeen.clear();
  console.log(`\r  clustering... done (${comparisons.toLocaleString()} pairwise comparisons)          `);

  const clusters = new Map();
  exactReps.forEach((_, i) => {
    const root = find(i);
    if (!clusters.has(root)) clusters.set(root, []);
    clusters.get(root).push(i);
  });

  const uniqueCount = clusters.size;
  console.log(`  distinct after near-dedupe : ${uniqueCount}`);
  console.log(`  collapsed as near-dupes    : ${exactReps.length - uniqueCount}`);

  // --- headline --------------------------------------------------------------
  const unique = [...clusters.values()].map((idxs) =>
    idxs.map((i) => exactReps[i]).reduce((best, s) => (s.stars > best.stars ? s : best))
  );
  const permissive = unique.filter((s) => s.permissive);
  const substantial = permissive.filter((s) => s.bytes >= 800);

  console.log('\n=== Funnel ===');
  console.log(`  harvested files          : ${totalFiles}`);
  console.log(`  after exact dedupe       : ${exactUnique}`);
  console.log(`  after near-dedupe        : ${uniqueCount}`);
  console.log(`  permissively licensed    : ${permissive.length}`);
  console.log(`  substantial (>=800 bytes): ${substantial.length}   <-- convertible playbooks`);

  const topRepos = {};
  for (const s of unique) topRepos[s.repo] = (topRepos[s.repo] ?? 0) + 1;
  const top = Object.entries(topRepos).sort((a, b) => b[1] - a[1]).slice(0, 15);
  console.log('\nTop sources (unique artifacts)');
  for (const [repo, n] of top) console.log(`  ${String(n).padStart(5)}  ${repo}`);

  console.log(`\n  phase A+B elapsed: ${((Date.now() - started) / 1000).toFixed(0)}s`);

  // --- Phase C: re-stream corpus, write full records for survivors only ----
  if (WRITE_UNIQUE) {
    const keepKeys = new Set(substantial.map((s) => s.key));
    const outFile = dataPath('unique.jsonl');
    const fd = fs.openSync(outFile, 'w');
    let written = 0;

    process.stdout.write('\n  phase C: writing unique.jsonl...');
    for (const c of iterJsonl('corpus.jsonl')) {
      const key = `${c.repo}@${c.path}`;
      if (keepKeys.has(key)) {
        fs.writeSync(fd, `${JSON.stringify(c)}\n`);
        written++;
        keepKeys.delete(key); // defensive: never write the same key twice
      }
    }
    fs.closeSync(fd);
    console.log(`\r  → data/unique.jsonl (${written} records, ready for conversion)          `);
    if (keepKeys.size) {
      console.log(`  note: ${keepKeys.size} expected key(s) were not found on the second pass — investigate before trusting the count above.`);
    }
  } else {
    console.log('\n  Re-run with --write-unique to emit data/unique.jsonl for the conversion stage.');
  }

  console.log(`  total elapsed: ${((Date.now() - started) / 1000).toFixed(0)}s`);
}

main();
