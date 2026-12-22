#!/usr/bin/env node
/**
 * Stage 4 — select up to N playbooks from unique.jsonl matching:
 *   - confidence == 'high'
 *   - non-coding (classified against the site's category taxonomy)
 *   - no topical overlap with existing site playbooks
 *
 * Three phases, each checkpointed so a crash never means re-paying for
 * classification already done:
 *
 *   Phase 1 (free): stream unique.jsonl, apply structural filters
 *     (confidence, has-title, per-repo cap), rank by repo stars, pull full
 *     content only for the shortlisted keys.
 *   Phase 2 (Batch API): classify each shortlisted candidate — is_coding,
 *     best-fit category, is_generic — against a cached system prompt listing
 *     the site's 34 categories.
 *   Phase 3 (Batch API): for phase-2 survivors, check topical overlap
 *     against existing playbooks in their predicted category (system prompt
 *     scoped per category, listing that category's existing titles).
 *
 * Batch IDs are persisted the instant a batch is created — a re-run resumes
 * polling an in-flight batch instead of resubmitting (and re-paying for) it.
 *
 * Usage:
 *   node scripts/pipeline/select.mjs --dry-run              # phase 1 only, no API calls, no cost
 *   node scripts/pipeline/select.mjs --dry-run --sample 20   # print 20 constructed prompts to eyeball
 *   node scripts/pipeline/select.mjs --target 5000           # the real run
 *   node scripts/pipeline/select.mjs --resume                # resume an in-flight batch
 */
import fs from 'fs';
import crypto from 'crypto';
import { iterJsonl, dataPath } from './lib/store.mjs';
import { createBatch, pollBatch, streamResults, resultText, getBatch } from './lib/anthropic-batch.mjs';
import { CATEGORIES, CODING_CATEGORY } from './lib/categories.mjs';

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : d;
};

const TARGET = Number(opt('target', '5000'));
const PER_REPO_CAP = Number(opt('per-repo-cap', '3'));
const DRY_RUN = flag('dry-run');
const SAMPLE = Number(opt('sample', '0'));
const MODEL = opt('model', 'claude-haiku-4-5');

const checkpointFile = dataPath('select.checkpoint.json');
function loadCheckpoint() {
  try {
    return JSON.parse(fs.readFileSync(checkpointFile, 'utf8'));
  } catch {
    return {};
  }
}
function saveCheckpoint(cp) {
  fs.writeFileSync(checkpointFile, JSON.stringify(cp, null, 2));
}

// ---------------------------------------------------------------------------
// Phase 1 — structural shortlist (free)
// ---------------------------------------------------------------------------

function buildShortlist() {
  console.log('=== Phase 1: structural shortlist ===');
  const perRepo = new Map(); // repo -> [{key, stars, bytes}]

  let scanned = 0;
  for (const r of iterJsonl('unique.jsonl')) {
    scanned++;
    if (r.confidence !== 'high') continue;
    if (!r.title || r.title.trim().length < 3) continue;
    const arr = perRepo.get(r.repo) ?? [];
    arr.push({ key: `${r.repo}@${r.path}`, stars: r.stars ?? 0, bytes: r.bytes });
    perRepo.set(r.repo, arr);
    if (scanned % 200000 === 0) process.stdout.write(`\r  scanned ${scanned.toLocaleString()}`);
  }
  console.log(`\r  scanned ${scanned.toLocaleString()} total records`);

  // Cap per repo (largest files first as a mild "more developed" tiebreak),
  // then rank repos by star count so the highest-signal repos are favored
  // when we later trim to a shortlist size.
  const repoReps = [];
  for (const [repo, items] of perRepo) {
    items.sort((a, b) => b.bytes - a.bytes);
    const kept = items.slice(0, PER_REPO_CAP);
    repoReps.push({ repo, stars: Math.max(...items.map((i) => i.stars)), items: kept });
  }
  repoReps.sort((a, b) => b.stars - a.stars);

  const shortlistKeys = new Set();
  for (const r of repoReps) for (const i of r.items) shortlistKeys.add(i.key);

  console.log(`  distinct repos           : ${repoReps.length}`);
  console.log(`  after ${PER_REPO_CAP}/repo cap        : ${shortlistKeys.size}`);
  return shortlistKeys;
}

function pullContent(keys) {
  console.log('  pulling full content for shortlisted keys...');
  const out = [];
  let found = 0;
  for (const c of iterJsonl('unique.jsonl')) {
    const key = `${c.repo}@${c.path}`;
    if (!keys.has(key)) continue;
    out.push({
      key,
      repo: c.repo,
      path: c.path,
      title: c.title,
      description: c.description ?? '',
      content: c.content,
      stars: c.stars ?? 0,
      bytes: c.bytes,
      license: c.license,
      sourceUrl: c.source_url,
      repoUrl: c.repo_url,
    });
    found++;
    if (found % 20000 === 0) process.stdout.write(`\r  pulled ${found.toLocaleString()}/${keys.size.toLocaleString()}`);
  }
  console.log(`\r  pulled ${found.toLocaleString()} full records                    `);
  return out;
}

// ---------------------------------------------------------------------------
// Phase 2 — coding / category / genericness classification
// ---------------------------------------------------------------------------

const STAGE1_SCHEMA = {
  type: 'object',
  properties: {
    c: { type: 'boolean', description: 'true if this is primarily about software development, programming, or working with code' },
    cat: { type: 'string', enum: CATEGORIES.map((c) => c.id) },
    g: { type: 'boolean', description: 'true if mostly generic/templated boilerplate with little specific, actionable, or domain-expert content' },
  },
  required: ['c', 'cat', 'g'],
  additionalProperties: false,
};

function stage1System() {
  const list = CATEGORIES.map((c) => `- ${c.id}: ${c.name} — ${c.description}`).join('\n');
  return `You are classifying AI agent skill files for a content directory of copy-paste Claude Code workflows.

For each skill, judge:
1. "c" (is_coding): true if the skill is PRIMARILY about software development — writing, reviewing, or debugging code; git/version control; APIs for developers; DevOps; testing frameworks; build tooling. false for a non-technical end use (writing, research, finance, health, personal productivity, business operations, creative work, legal, HR, sales, etc.) even if a developer could theoretically use it.
2. "cat": the single best-fit category id from this list (use "developer-tools" only when "c" is true):
${list}
3. "g" (is_generic): true if the skill is mostly boilerplate/templated with little specific, actionable, or domain-expert substance. false if it demonstrates real technique or genuine domain expertise.`;
}

function stage1UserContent(item) {
  const snippet = item.content.slice(0, 700).replace(/\s+/g, ' ').trim();
  return `TITLE: ${item.title}\nDESCRIPTION: ${item.description}\nCONTENT: ${snippet}`;
}

function keyToCustomId(key) {
  // custom_id must be short + URL-safe; keys can be long paths with slashes.
  return crypto.createHash('sha1').update(key).digest('hex');
}

async function runStage1(items) {
  console.log(`\n=== Phase 2: coding/category/generic classification (${items.length.toLocaleString()} items) ===`);
  const idToKey = new Map(items.map((it) => [keyToCustomId(it.key), it.key]));

  const cp = loadCheckpoint();
  let batchId = cp.stage1BatchId;

  if (!batchId) {
    const system = stage1System();
    const requests = items.map((it) => ({
      custom_id: keyToCustomId(it.key),
      params: {
        model: MODEL,
        max_tokens: 100,
        system,
        messages: [{ role: 'user', content: stage1UserContent(it) }],
        output_config: { format: { type: 'json_schema', schema: STAGE1_SCHEMA } },
      },
    }));

    console.log('  submitting batch...');
    const batch = await createBatch(requests);
    batchId = batch.id;
    saveCheckpoint({ ...cp, stage1BatchId: batchId, stage1ItemCount: items.length });
    console.log(`  batch created: ${batchId} (persisted — safe to Ctrl-C and resume)`);
  } else {
    console.log(`  resuming existing batch: ${batchId}`);
  }

  const finalBatch = await pollBatch(batchId, {
    onTick: (b, line) => console.log(`  [${new Date().toISOString()}] ${line}`),
  });

  if (!finalBatch.results_url) {
    throw new Error(`Batch ${batchId} ended with no results_url — check status: ${finalBatch.processing_status}`);
  }

  const results = new Map(); // key -> {c, cat, g}
  let errored = 0;
  for await (const row of streamResults(finalBatch.results_url)) {
    const key = idToKey.get(row.custom_id);
    if (!key) continue;
    if (row.result?.type !== 'succeeded') {
      errored++;
      continue;
    }
    const text = resultText(row.result);
    try {
      results.set(key, JSON.parse(text));
    } catch {
      errored++;
    }
  }
  console.log(`  classified ${results.size.toLocaleString()} (${errored} errored/unparseable)`);
  return results;
}

// ---------------------------------------------------------------------------
// Phase 3 — overlap check against existing playbooks, scoped per category
// ---------------------------------------------------------------------------

const STAGE2_SCHEMA = {
  type: 'object',
  properties: {
    dup: { type: 'boolean', description: 'true if this candidate substantially duplicates the topic/purpose of one of the listed existing playbooks' },
    match: { type: 'integer', description: 'the number of the matched existing playbook, or 0 if dup is false' },
  },
  required: ['dup', 'match'],
  additionalProperties: false,
};

function stage2System(categoryName, existingTitles) {
  const list = existingTitles.map((t, i) => `${i + 1}. ${t.title} — ${t.description ?? ''}`).join('\n');
  return `You are checking whether a candidate skill duplicates existing content in a "${categoryName}" content directory.

Existing playbooks already published in this category:
${list || '(none yet)'}

For the candidate given, determine if it substantially duplicates the TOPIC or PURPOSE of one of the playbooks above — even if the wording, framing, or target audience differs somewhat. Minor differences in scope or angle do NOT count as duplicates; only flag genuine topical overlap where a user would reasonably find both playbooks redundant.`;
}

async function runStage2(items, classifications, existingByCategory) {
  const candidates = items.filter((it) => {
    const cls = classifications.get(it.key);
    return cls && cls.c === false && cls.g === false && cls.cat !== CODING_CATEGORY;
  });
  console.log(`\n=== Phase 3: overlap check (${candidates.length.toLocaleString()} non-coding, non-generic survivors) ===`);

  if (!candidates.length) return new Map();

  const idToKey = new Map(candidates.map((it) => [keyToCustomId(it.key), it.key]));
  const cp = loadCheckpoint();
  let batchId = cp.stage2BatchId;

  if (!batchId) {
    // Group requests by predicted category so each shares one (cacheable)
    // per-category system prompt rather than paying for 34 lists on every call.
    const requests = candidates.map((it) => {
      const cls = classifications.get(it.key);
      const catInfo = CATEGORIES.find((c) => c.id === cls.cat);
      const existing = existingByCategory[cls.cat] ?? [];
      return {
        custom_id: keyToCustomId(it.key),
        params: {
          model: MODEL,
          max_tokens: 80,
          system: stage2System(catInfo?.name ?? cls.cat, existing),
          messages: [{ role: 'user', content: `TITLE: ${it.title}\nDESCRIPTION: ${it.description}` }],
          output_config: { format: { type: 'json_schema', schema: STAGE2_SCHEMA } },
        },
      };
    });

    console.log('  submitting batch...');
    const batch = await createBatch(requests);
    batchId = batch.id;
    saveCheckpoint({ ...cp, stage2BatchId: batchId, stage2ItemCount: candidates.length });
    console.log(`  batch created: ${batchId} (persisted — safe to Ctrl-C and resume)`);
  } else {
    console.log(`  resuming existing batch: ${batchId}`);
  }

  const finalBatch = await pollBatch(batchId, {
    onTick: (b, line) => console.log(`  [${new Date().toISOString()}] ${line}`),
  });

  if (!finalBatch.results_url) {
    throw new Error(`Batch ${batchId} ended with no results_url — check status: ${finalBatch.processing_status}`);
  }

  const results = new Map();
  let errored = 0;
  for await (const row of streamResults(finalBatch.results_url)) {
    const key = idToKey.get(row.custom_id);
    if (!key) continue;
    if (row.result?.type !== 'succeeded') {
      errored++;
      continue;
    }
    const text = resultText(row.result);
    try {
      results.set(key, JSON.parse(text));
    } catch {
      errored++;
    }
  }
  console.log(`  checked ${results.size.toLocaleString()} (${errored} errored/unparseable)`);
  return results;
}

// ---------------------------------------------------------------------------

async function main() {
  const shortlistKeys = buildShortlist();
  const items = pullContent(shortlistKeys);

  if (DRY_RUN) {
    console.log('\n=== Dry run — stopping before any API calls ===');
    console.log(`  would classify: ${items.length.toLocaleString()} candidates`);
    console.log(`  stage 1 system prompt: ${stage1System().length} chars`);
    if (SAMPLE) {
      console.log(`\n--- ${SAMPLE} sample stage-1 requests ---`);
      for (const it of items.slice(0, SAMPLE)) {
        console.log(`\n[${it.repo}] ${it.title} (${it.stars}★)`);
        console.log(stage1UserContent(it));
      }
    }
    return;
  }

  const existingRaw = JSON.parse(fs.readFileSync(dataPath('existing-playbooks.json'), 'utf8'));

  const classifications = await runStage1(items);
  const overlaps = await runStage2(items, classifications, existingRaw);

  // --- final selection -------------------------------------------------------
  const survivors = items.filter((it) => {
    const cls = classifications.get(it.key);
    if (!cls || cls.c !== false || cls.g !== false || cls.cat === CODING_CATEGORY) return false;
    const ov = overlaps.get(it.key);
    if (ov?.dup) return false;
    return true;
  });

  survivors.sort((a, b) => b.stars - a.stars);
  const selected = survivors.slice(0, TARGET);

  const outFile = dataPath('selected.jsonl');
  fs.writeFileSync(
    outFile,
    selected
      .map((it) => {
        const cls = classifications.get(it.key);
        return JSON.stringify({ ...it, predictedCategory: cls.cat });
      })
      .join('\n') + '\n'
  );

  console.log('\n=== Selection complete ===');
  console.log(`  shortlisted     : ${items.length.toLocaleString()}`);
  console.log(`  non-coding      : ${[...classifications.values()].filter((c) => c.c === false).length.toLocaleString()}`);
  console.log(`  non-generic too : ${[...classifications.values()].filter((c) => c.c === false && c.g === false).length.toLocaleString()}`);
  console.log(`  no overlap too  : ${survivors.length.toLocaleString()}`);
  console.log(`  selected (top ${TARGET})`);
  console.log(`  → data/selected.jsonl (${selected.length} records)`);

  const byCategory = {};
  for (const it of selected) {
    const c = classifications.get(it.key).cat;
    byCategory[c] = (byCategory[c] ?? 0) + 1;
  }
  console.log('\nSelected by category:');
  for (const [cat, n] of Object.entries(byCategory).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(n).padStart(5)}  ${cat}`);
  }
}

main().catch((err) => {
  console.error('\nFATAL:', err.message);
  process.exit(1);
});
