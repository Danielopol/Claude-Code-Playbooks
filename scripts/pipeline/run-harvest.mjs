#!/usr/bin/env node
/**
 * Supervisor for harvest.mjs on long unattended runs.
 *
 * The first full-scale run OOM'd after ~5 hours as a single process (root
 * cause: an O(n^2) pending.shift() queue, now fixed in harvest.mjs — see the
 * comment there). Rather than trust that fix alone to hold for a multi-hour
 * unattended crawl, this wrapper makes memory bounded by construction: each
 * child processes at most `--batch` repos, then exits cleanly and gets
 * relaunched. Every stage is already checkpointed, so a relaunch costs
 * nothing — it picks up exactly where the last one stopped.
 *
 * Usage:
 *   node scripts/pipeline/run-harvest.mjs
 *   node scripts/pipeline/run-harvest.mjs --batch 2000 --heap 5120
 *   node scripts/pipeline/run-harvest.mjs -- --all-licenses   # passthrough to harvest.mjs
 */
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dataPath } from './lib/store.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const harvestScript = path.join(here, 'harvest.mjs');

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const BATCH = Number(opt('batch', '2000'));
// Node's default old-space limit is ~4GB on this platform, which is what the
// first run exhausted. Give real headroom above that without starving the
// rest of the machine on an overnight run — adjust for your available RAM.
const HEAP_MB = Number(opt('heap', '5120'));

// Everything after a literal `--` passes straight through to harvest.mjs.
const passthroughIdx = args.indexOf('--');
const passthrough = passthroughIdx >= 0 ? args.slice(passthroughIdx + 1) : [];

const sentinel = dataPath('harvest.exhausted');
// Stale sentinel from a previous completed run would cause a false "done"
// on the very first check — clear it before starting.
try {
  fs.unlinkSync(sentinel);
} catch {
  /* didn't exist */
}

function runOnce(attempt) {
  return new Promise((resolve, reject) => {
    console.log(`\n${'='.repeat(70)}`);
    console.log(`  supervisor: launching batch #${attempt} (max ${BATCH} repos, ${HEAP_MB}MB heap)`);
    console.log('='.repeat(70));

    const child = spawn(
      process.execPath,
      [`--max-old-space-size=${HEAP_MB}`, harvestScript, '--batch', String(BATCH), ...passthrough],
      { stdio: 'inherit' }
    );

    child.on('exit', (code, signal) => {
      if (signal) return reject(new Error(`harvest.mjs killed by signal ${signal}`));
      if (code !== 0) return reject(new Error(`harvest.mjs exited with code ${code}`));
      resolve();
    });
    child.on('error', reject);
  });
}

async function main() {
  let attempt = 1;
  const started = Date.now();

  while (true) {
    try {
      await runOnce(attempt);
    } catch (err) {
      console.error(`\n  supervisor: batch #${attempt} failed — ${err.message}`);
      console.error('  waiting 30s before retry (checkpointed progress is not lost)...');
      await new Promise((r) => setTimeout(r, 30000));
      attempt++;
      continue;
    }

    const done = fs.existsSync(sentinel) && fs.readFileSync(sentinel, 'utf8').trim() === '1';
    if (done) {
      console.log(`\n  supervisor: queue exhausted after ${attempt} batch(es).`);
      console.log(`  total elapsed: ${((Date.now() - started) / 60000).toFixed(1)}m`);
      console.log('  Next: node scripts/pipeline/report.mjs --write-unique');
      return;
    }

    attempt++;
  }
}

main().catch((err) => {
  console.error('\nFATAL:', err.message);
  process.exit(1);
});
