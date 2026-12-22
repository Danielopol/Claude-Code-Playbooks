#!/usr/bin/env node
/**
 * Free alternative to select.mjs's paid LLM classification: export the
 * structurally-filtered shortlist into a spreadsheet for manual review, so
 * "non-coding" and "original" can be judged by an actual human instead of
 * a model — $0, and catches nuances a classifier would miss.
 *
 * Same structural filters as select.mjs (confidence == 'high', has a title,
 * max 3 per repo), same shortlist. The only new thing here is presentation:
 * a spreadsheet with a free coding-keyword heuristic as a sort/filter aid
 * (NOT authoritative — label it as a hint), plus reference sheets for your
 * existing categories and existing playbooks so overlap-checking is a
 * filter-and-glance instead of a memory test.
 *
 * Output: data/review.xlsx
 *   Sheet "Candidates"        — the shortlist, with a blank `select` column
 *   Sheet "Existing Playbooks"— your 1,195 current playbooks, for the
 *                               overlap check, filterable by category
 *   Sheet "Categories"        — the 34 category ids/names/descriptions
 *
 * Usage:
 *   node scripts/pipeline/export-for-review.mjs
 *   node scripts/pipeline/export-for-review.mjs --limit 500   # smoke test
 */
import fs from 'fs';
import XLSX from 'xlsx';
import { iterJsonl, dataPath } from './lib/store.mjs';
import { CATEGORIES } from './lib/categories.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : d;
};
const PER_REPO_CAP = Number(opt('per-repo-cap', '3'));
const LIMIT = Number(opt('limit', '0')); // 0 = no limit, real run

// --- free coding-keyword heuristic ------------------------------------------
// A HINT column, not a filter — every candidate still ships to the sheet.
// Kinds native to a coding-only tool are near-certain; the rest fall back to
// keyword scoring on title+description+a content snippet.
const CODING_TOOL_KINDS = new Set([
  'cursor-rules', 'copilot-instructions', 'copilot-prompt', 'codex-md',
  'cline-rules', 'roo-rules', 'continue-rules', 'windsurf-rules',
]);

const CODING_KEYWORDS = [
  'python', 'javascript', 'typescript', 'golang', 'rust', 'java ', 'c\\+\\+', 'c#',
  'ruby', 'php', 'swift', 'kotlin', ' sql', 'bash script', 'shell script',
  'code review', 'pull request', 'git commit', 'unit test', 'integration test',
  'debug', 'refactor', 'codebase', 'repository', 'api endpoint', 'rest api',
  'database schema', 'backend', 'frontend', 'deploy', 'docker', 'kubernetes',
  'ci/cd', 'npm install', 'pip install', 'software engineer', 'programmer',
  'compile', 'build system', 'package manager', 'linter', 'type checking',
  'microservice', 'sdk', 'cli tool', 'command line', 'terminal command',
  'algorithm', 'data structure', 'source code', 'stack trace', 'exception handling',
];
const CODING_RE = new RegExp(`\\b(${CODING_KEYWORDS.join('|')})`, 'i');

function likelyCodingHint(kind, title, description, content) {
  if (CODING_TOOL_KINDS.has(kind)) return 'likely (tool-specific format)';
  const text = `${title} ${description} ${content.slice(0, 1500)}`;
  const matches = text.match(CODING_RE);
  if (!matches) return 'unlikely';
  return `maybe (matched "${matches[0]}")`;
}

// --- phase 1: shortlist (identical logic to select.mjs) --------------------

function buildShortlist() {
  console.log('=== Building shortlist ===');
  const perRepo = new Map();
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

  const repoReps = [];
  for (const [repo, items] of perRepo) {
    items.sort((a, b) => b.bytes - a.bytes);
    repoReps.push({ repo, stars: Math.max(...items.map((i) => i.stars)), items: items.slice(0, PER_REPO_CAP) });
  }
  repoReps.sort((a, b) => b.stars - a.stars);

  const keys = new Set();
  for (const r of repoReps) for (const i of r.items) keys.add(i.key);
  console.log(`  distinct repos: ${repoReps.length} | shortlist: ${keys.size}`);
  return keys;
}

function pullRows(keys) {
  console.log('  pulling full records for shortlisted keys...');
  const rows = [];
  let found = 0;
  for (const c of iterJsonl('unique.jsonl')) {
    const key = `${c.repo}@${c.path}`;
    if (!keys.has(key)) continue;
    rows.push({
      select: '',
      title: c.title,
      description: c.description ?? '',
      likely_coding: likelyCodingHint(c.kind, c.title, c.description ?? '', c.content),
      stars: c.stars ?? 0,
      kind: c.kind,
      repo: c.repo,
      path: c.path,
      bytes: c.bytes,
      license: c.license,
      content_preview: c.content.slice(0, 300).replace(/\s+/g, ' ').trim(),
      source_url: c.source_url ?? '',
    });
    found++;
    if (LIMIT && found >= LIMIT) break;
    if (found % 20000 === 0) process.stdout.write(`\r  pulled ${found.toLocaleString()}`);
  }
  console.log(`\r  pulled ${found.toLocaleString()} records                    `);
  rows.sort((a, b) => b.stars - a.stars);
  return rows;
}

// --- reference sheets --------------------------------------------------------

function existingPlaybookRows() {
  const byCategory = JSON.parse(fs.readFileSync(dataPath('existing-playbooks.json'), 'utf8'));
  const rows = [];
  for (const [category, items] of Object.entries(byCategory)) {
    for (const it of items) {
      rows.push({ category, title: it.title, description: it.description ?? '' });
    }
  }
  rows.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
  return rows;
}

function categoryRows() {
  return CATEGORIES.map((c) => ({ id: c.id, name: c.name, description: c.description }));
}

// --- sheet construction ------------------------------------------------------

function autoWidth(rows, keys) {
  return keys.map((k) => {
    const maxLen = Math.max(k.length, ...rows.slice(0, 2000).map((r) => String(r[k] ?? '').length));
    return { wch: Math.min(Math.max(maxLen + 2, 10), 60) };
  });
}

function addSheet(wb, name, rows, headerOrder) {
  const ws = XLSX.utils.json_to_sheet(rows, { header: headerOrder });
  ws['!cols'] = autoWidth(rows, headerOrder);
  ws['!autofilter'] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: rows.length, c: headerOrder.length - 1 } }) };
  ws['!freeze'] = { xSplit: 0, ySplit: 1 }; // freeze header row
  // Older SheetJS CE freeze API uses pane refs directly; set both for compatibility.
  ws['!pane'] = { ySplit: 1, topLeftCell: 'A2', activePane: 'bottomLeft', state: 'frozen' };
  XLSX.utils.book_append_sheet(wb, ws, name);
}

function main() {
  const keys = buildShortlist();
  const candidateRows = pullRows(keys);
  const existingRows = existingPlaybookRows();
  const catRows = categoryRows();

  console.log('\n=== Building workbook ===');
  const wb = XLSX.utils.book_new();
  addSheet(wb, 'Candidates', candidateRows, [
    'select', 'title', 'description', 'likely_coding', 'stars', 'kind',
    'repo', 'path', 'bytes', 'license', 'content_preview', 'source_url',
  ]);
  addSheet(wb, 'Existing Playbooks', existingRows, ['category', 'title', 'description']);
  addSheet(wb, 'Categories', catRows, ['id', 'name', 'description']);

  const outFile = dataPath('review.xlsx');
  XLSX.writeFile(wb, outFile);

  const stats = fs.statSync(outFile);
  console.log(`\n  → ${outFile}`);
  console.log(`  ${(stats.size / 1024 / 1024).toFixed(1)} MB, ${candidateRows.length.toLocaleString()} candidates, ${existingRows.length} existing playbooks for reference`);
  console.log('\n  How to use it:');
  console.log('  1. Open in Excel/Google Sheets. Sheet "Candidates" is sorted by stars descending.');
  console.log('  2. "likely_coding" is a free keyword heuristic, NOT authoritative — a hint to sort/filter by, verify yourself.');
  console.log('  3. Check "Existing Playbooks" (filter by category) before marking something as new.');
  console.log('  4. Mark the "select" column (e.g. "y") for rows you want, and send the file back.');
}

main();
