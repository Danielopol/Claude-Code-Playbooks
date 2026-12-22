#!/usr/bin/env node
/**
 * Assembles a weekly newsletter issue and (optionally) creates it as a DRAFT
 * broadcast in Resend.
 *
 * The script does assembly, never editorial. It picks candidates, renders the
 * HTML, and stops. You read the draft, rewrite the lead paragraph in your own
 * voice, and press Send yourself in the Resend dashboard.
 *
 * Safety properties:
 *
 *   1. Nothing here can send. There is no code path that sets `send: true` or
 *      `scheduled_at`, so the only way mail leaves is you pressing Send.
 *   2. `--create` requires a segment id passed explicitly (flag or env). The
 *      Resend API rejects a broadcast with no recipient (422
 *      missing_required_field), so an unaddressed draft is not possible —
 *      which makes addressing it a decision you have to make out loud rather
 *      than a default the script picks for you.
 *
 * Usage:
 *   npm run newsletter                      # render to newsletter/out/
 *   npm run newsletter -- --lead=some-slug  # choose the lead playbook
 *   npm run newsletter -- --create          # also create the Resend draft
 *   npm run newsletter -- --record          # mark the issue sent (advances state)
 *   npm run newsletter -- --stats           # audience size (paginated, exact)
 *
 * State lives in newsletter/issues.json: which issues went out, when, and which
 * playbooks each one featured. "New since last issue" and "don't repeat an
 * archive pick" are both derived from it.
 */
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const root = process.cwd();

// Next.js loads .env.local for the app, but a plain `node scripts/...` does not.
// Without this, RESEND_API_KEY and NEWSLETTER_REPLY_TO are simply absent — and
// a missing reply_to fails silently, producing an issue whose "hit reply"
// invitation bounces. Node >=20.6 only; ignore if the file is missing.
try {
  process.loadEnvFile(path.join(root, '.env.local'));
} catch {
  // No .env.local, or a Node too old for loadEnvFile — env vars can still be
  // exported by hand.
}

const INDEX = path.join(root, 'src/lib/playbooks-index.json');
const PLAYBOOKS_DIR = path.join(root, 'src/content/playbooks');
const BLOG_INTERNAL = path.join(root, 'src/lib/blog-internal.ts');
const STATE_FILE = path.join(root, 'newsletter/issues.json');
const OUT_DIR = path.join(root, 'newsletter/out');

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.claudecodehq.com').replace(/\/$/, '');
const FROM = process.env.NEWSLETTER_FROM || 'Playbooks <playbooks@claudecodehq.com>';
const REPLY_TO = process.env.NEWSLETTER_REPLY_TO || '';
const TOPIC_ID = process.env.RESEND_TOPIC_ID || '277ab283-2e49-478b-ba84-37c7444af10d';

/** How many "also new" items sit under the lead. Past ~5 the issue stops being skimmable. */
const ALSO_NEW_COUNT = 4;
/** An archive pick must be at least this old, so it never collides with "new this week". */
const ARCHIVE_MIN_AGE_DAYS = 45;

// ---------------------------------------------------------------- args

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? true];
  })
);

// ---------------------------------------------------------------- state

function loadState() {
  if (!fs.existsSync(STATE_FILE)) return { issues: [] };
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch (err) {
    fail(`newsletter/issues.json is not valid JSON (${err.message}). Fix or delete it.`);
  }
}

function saveState(state) {
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n');
}

/** Every slug any past issue has already featured, in any slot. */
function alreadyFeatured(state) {
  return new Set(state.issues.flatMap((i) => i.featured ?? []));
}

// ---------------------------------------------------------------- content

function loadIndex() {
  if (!fs.existsSync(INDEX)) {
    fail(`${INDEX} not found. Run \`npm run index\` first.`);
  }
  return JSON.parse(fs.readFileSync(INDEX, 'utf8'));
}

/**
 * seoHook is deliberately excluded from the prebuilt index (it would roughly
 * double its size), but it is the best one-line pitch a playbook has — it was
 * written to sell the problem. Read it from the MDX for the handful of
 * playbooks that actually make it into the issue.
 */
function readHook(slug) {
  const file = path.join(PLAYBOOKS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  try {
    const { data } = matter(fs.readFileSync(file, 'utf8'));
    return data.seoHook || null;
  } catch {
    return null;
  }
}

/**
 * blog-internal.ts is TypeScript, so a plain .mjs script cannot import it.
 * Scrape the fields we need, the same way build-index.mjs scrapes category IDs
 * out of categories.ts.
 */
function latestInternalPost(excludeSlugs) {
  if (!fs.existsSync(BLOG_INTERNAL)) return null;
  const source = fs.readFileSync(BLOG_INTERNAL, 'utf8');

  const posts = [];
  for (const block of source.split(/\n\s*\{\s*\n/).slice(1)) {
    const pick = (key) => block.match(new RegExp(`^\\s*${key}:\\s*(['"])([\\s\\S]*?)\\1,`, 'm'))?.[2];
    const slug = pick('slug');
    const title = pick('title');
    const createdAt = pick('createdAt');
    if (slug && title && createdAt) posts.push({ slug, title, createdAt });
  }

  // "Newest" is a default, not a rule — two posts on the same tool in
  // consecutive issues reads like a paid push. --blog=<slug> overrides it.
  if (args.blog && args.blog !== true) {
    const chosen = posts.find((p) => p.slug === args.blog);
    if (!chosen) fail(`--blog=${args.blog} matched no internal blog post.`);
    return chosen;
  }

  return posts
    .filter((p) => !excludeSlugs.has(p.slug))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0] ?? null;
}

function daysAgo(dateStr) {
  return (Date.now() - Date.parse(dateStr)) / 86_400_000;
}

/**
 * The lead paragraph is the one part of an issue that has to be written by a
 * person — it is where the voice lives, and a generated one reads like it.
 * Drop it in newsletter/intro/issue-NNN.md (or pass --intro=path) and it
 * replaces the default boilerplate. Blank lines separate paragraphs;
 * [text](url) becomes a link.
 */
function loadIntro(issueNumber) {
  const file = args.intro
    ? path.resolve(root, String(args.intro))
    : path.join(root, 'newsletter/intro', `issue-${String(issueNumber).padStart(3, '0')}.md`);

  if (!fs.existsSync(file)) {
    if (args.intro) fail(`--intro=${args.intro} not found.`);
    return null;
  }
  return fs
    .readFileSync(file, 'utf8')
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);
}

// ---------------------------------------------------------------- selection

function selectContent(index, state) {
  const seen = alreadyFeatured(state);
  const lastIssue = state.issues[state.issues.length - 1];
  const since = args.since || lastIssue?.date || null;

  // Anything added since the last issue went out. Without a previous issue
  // there is no "since", so this is empty and the issue runs on archive picks —
  // which is exactly right for a first send to a list that has never heard
  // from you.
  //
  // `createdAt` is a date with no time, so "after the last issue" cannot be
  // told apart from "the same day, after it was sent". A strict `>` silently
  // dropped everything published on the send day itself: 23 playbooks added on
  // Oct 27, hours after issue 8 went out, were invisible to weekly mode. `>=`
  // is safe because `seen` already excludes whatever an issue actually featured.
  const isNew = (p) =>
    since && typeof p.createdAt === 'string' && p.createdAt >= since && !seen.has(p.slug);
  const fresh = index
    .filter(isNew)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.slug.localeCompare(b.slug));

  // There is no popularity data in the repo, so a "best of" issue cannot be
  // derived — it has to be curated. --picks is how you hand-pick the lineup,
  // which is what issue 1 needs: a list that has never heard from you wants
  // your five best playbooks, not last week's additions.
  const picks = args.picks
    ? String(args.picks).split(',').map((s) => s.trim()).filter(Boolean).map((slug) => {
        const found = index.find((p) => p.slug === slug);
        if (!found) fail(`--picks contains "${slug}", which matched no playbook.`);
        return found;
      })
    : null;

  let lead;
  if (args.lead) {
    lead = index.find((p) => p.slug === args.lead);
    if (!lead) fail(`--lead=${args.lead} matched no playbook.`);
  } else if (picks) {
    lead = picks[0];
  } else {
    // Prefer a new playbook that has a seoHook, since the lead slot is the one
    // place a real pitch earns its space.
    lead = fresh.find((p) => readHook(p.slug)) || fresh[0] || null;
  }

  const taken = new Set([lead?.slug].filter(Boolean));
  const pool = picks ?? fresh;
  const alsoNew = pool.filter((p) => !taken.has(p.slug)).slice(0, picks ? Infinity : ALSO_NEW_COUNT);
  alsoNew.forEach((p) => taken.add(p.slug));

  // The archive slot is what makes a 1,200-playbook library pay off, and it is
  // why a quiet publishing week still produces a real issue.
  const eligible = index
    .filter((p) => !seen.has(p.slug) && !taken.has(p.slug) && daysAgo(p.createdAt) >= ARCHIVE_MIN_AGE_DAYS)
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const issueNumber = state.issues.length + 1;
  // Stride by a prime so consecutive issues land far apart in the sorted list
  // instead of walking the alphabet. A curated issue is already all archive,
  // so the slot would be redundant there.
  const archive =
    picks || !eligible.length ? null : eligible[(issueNumber * 7919) % eligible.length];

  if (!lead && !archive) {
    fail(
      'Nothing to feature — no new playbooks since the last issue and no eligible archive picks.\n' +
        '  Curate one by hand instead: npm run newsletter -- --picks=slug-a,slug-b,slug-c'
    );
  }

  const blogSlugs = new Set(state.issues.map((i) => i.blog).filter(Boolean));
  const blog = latestInternalPost(blogSlugs);

  return { issueNumber, since, lead, alsoNew, archive, blog, curated: Boolean(picks) };
}

// ---------------------------------------------------------------- render

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Click data comes from UTM params read in Vercel Analytics rather than from
 * Resend click tracking, which would rewrite every link through a tracking
 * subdomain — an extra redirect hop on a domain with no sending reputation yet.
 */
function link(pathname, issueNumber) {
  const campaign = `issue-${String(issueNumber).padStart(3, '0')}`;
  return `${SITE}${pathname}?utm_source=newsletter&utm_medium=email&utm_campaign=${campaign}`;
}

/**
 * Curated issues default to a neutral heading, but --picks is also how you hand-pick
 * from a week's genuinely new additions — in which case "Also new" is the honest label.
 */
function sectionLabel(curated) {
  if (args.section && args.section !== true) return String(args.section);
  return curated ? 'More to start with' : 'Also new';
}

/**
 * A period ending one of these is not a sentence end. Without this list,
 * "deliberate text-wrap usage (balance vs. pretty)" shipped as a bullet that
 * stopped dead at "(balance vs.".
 */
const ABBREVIATIONS = new Set(['vs', 'e.g', 'i.e', 'etc', 'approx', 'incl', 'cf', 'al', 'no', 'fig', 'mr', 'ms', 'dr', 'st']);

/** First sentence only — descriptions run long and the bullets need to stay scannable. */
function firstSentence(text) {
  const s = String(text ?? '').trim();
  // A real boundary is terminal punctuation followed by whitespace and then a
  // capital, digit or quote — or the end of the text. A lowercase continuation
  // ("vs. pretty") is never a new sentence.
  const boundary = /[.!?](?=\s+["'“‘(\[]?[A-Z0-9]|\s*$)/g;
  let m;
  while ((m = boundary.exec(s))) {
    const word = s.slice(0, m.index).match(/([A-Za-z.]+)$/)?.[1]?.toLowerCase();
    if (m[0] === '.' && word && ABBREVIATIONS.has(word)) continue;
    return s.slice(0, m.index + 1).trim();
  }
  return s;
}

function renderHtml({ issueNumber, lead, alsoNew, archive, blog, curated }) {
  const url = (p) => link(p, issueNumber);
  const A = (href, text) =>
    `<a href="${esc(href)}" style="color:#1a56db;text-decoration:underline;">${esc(text)}</a>`;

  const parts = [];

  const intro = loadIntro(issueNumber);
  if (intro) {
    // Escape first, then re-introduce links, so intro copy can never inject markup.
    const md = (p) =>
      esc(p).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) =>
        `<a href="${href.startsWith('http') ? href : esc(link(href, issueNumber))}" style="color:#1a56db;text-decoration:underline;">${text}</a>`
      );
    for (const p of intro) {
      parts.push(`
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#111827;">${md(p)}</p>`);
    }
  } else {
    parts.push(`
    <p style="margin:0 0 20px;font-size:16px;line-height:1.6;color:#111827;">
      You signed up for this at ${A(url('/'), 'claudecodehq.com')} — one short email a week
      with new Claude Code workflows.
    </p>`);
  }

  if (lead) {
    const hook = readHook(lead.slug) || lead.description;
    parts.push(`
    <h2 style="margin:32px 0 8px;font-size:20px;line-height:1.3;color:#111827;font-weight:600;">
      ${A(url(`/playbooks/${lead.slug}`), lead.title)}
    </h2>
    <p style="margin:0 0 12px;font-size:16px;line-height:1.6;color:#374151;">${esc(hook)}</p>
    <p style="margin:0 0 24px;font-size:15px;line-height:1.6;">
      ${A(url(`/playbooks/${lead.slug}`), 'Get the template →')}
      <span style="color:#6b7280;">&nbsp;·&nbsp;${esc(lead.difficulty)} · ${esc(lead.timeToSetup)} setup</span>
    </p>`);
  }

  if (alsoNew.length) {
    parts.push(`
    <h3 style="margin:32px 0 12px;font-size:13px;letter-spacing:0.05em;text-transform:uppercase;color:#6b7280;font-weight:600;">
      ${esc(sectionLabel(curated))}
    </h3>`);
    for (const p of alsoNew) {
      parts.push(`
    <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#374151;">
      <strong style="color:#111827;">${A(url(`/playbooks/${p.slug}`), p.title)}</strong><br/>
      ${esc(firstSentence(p.description))}
    </p>`);
    }
  }

  if (archive) {
    parts.push(`
    <h3 style="margin:32px 0 12px;font-size:13px;letter-spacing:0.05em;text-transform:uppercase;color:#6b7280;font-weight:600;">
      From the archive
    </h3>
    <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#374151;">
      <strong style="color:#111827;">${A(url(`/playbooks/${archive.slug}`), archive.title)}</strong><br/>
      ${esc(firstSentence(archive.description))}
    </p>`);
  }

  if (blog) {
    parts.push(`
    <h3 style="margin:32px 0 12px;font-size:13px;letter-spacing:0.05em;text-transform:uppercase;color:#6b7280;font-weight:600;">
      One read
    </h3>
    <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#374151;">
      ${A(url(`/blog/${blog.slug}`), blog.title)}
    </p>`);
  }

  // A question that invites a reply. Replies are the strongest positive signal
  // a young sending domain can accumulate.
  parts.push(`
    <p style="margin:32px 0 0;font-size:16px;line-height:1.6;color:#111827;">
      What are you using Claude Code for that isn't covered here? Hit reply and tell me —
      it's usually where the next playbook comes from.
    </p>`);

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Claude Code Playbooks</title></head>
<body style="margin:0;padding:0;background:#f6f7f9;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6f7f9;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:8px;">
<tr><td style="padding:32px 28px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
${parts.join('\n')}
<hr style="border:0;border-top:1px solid #e5e7eb;margin:32px 0 16px;"/>
<p style="margin:0;font-size:13px;line-height:1.6;color:#6b7280;">
  You're getting this because you subscribed at
  <a href="${esc(link('/', issueNumber))}" style="color:#6b7280;">claudecodehq.com</a>.<br/>
  <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#6b7280;text-decoration:underline;">Unsubscribe or change what you get</a>
</p>
</td></tr></table>
</td></tr></table>
</body></html>`;
}

function renderText({ issueNumber, lead, alsoNew, archive, blog, curated }) {
  const url = (p) => link(p, issueNumber);
  const intro = loadIntro(issueNumber);
  const out = intro
    ? [...intro.flatMap((p) => [p.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'), ''])]
    : ['You signed up for this at claudecodehq.com — one short email a week with new Claude Code workflows.', ''];

  if (lead) {
    out.push(lead.title.toUpperCase(), '', readHook(lead.slug) || lead.description, '', url(`/playbooks/${lead.slug}`), '');
  }
  if (alsoNew.length) {
    out.push(sectionLabel(curated).toUpperCase(), '');
    for (const p of alsoNew) out.push(`* ${p.title}`, `  ${firstSentence(p.description)}`, `  ${url(`/playbooks/${p.slug}`)}`, '');
  }
  if (archive) {
    out.push('FROM THE ARCHIVE', '', `${archive.title}`, firstSentence(archive.description), url(`/playbooks/${archive.slug}`), '');
  }
  if (blog) {
    out.push('ONE READ', '', blog.title, url(`/blog/${blog.slug}`), '');
  }

  out.push(
    "What are you using Claude Code for that isn't covered here? Hit reply and tell me.",
    '',
    '---',
    'You subscribed at claudecodehq.com.',
    'Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}'
  );
  return out.join('\n');
}

function subjectFor({ lead, archive }) {
  if (args.subject) return String(args.subject);
  const p = lead || archive;
  return p ? `New: ${p.title}` : 'Claude Code Playbooks';
}

// ---------------------------------------------------------------- resend

async function createDraft({ issueNumber, subject, html, text }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) fail('RESEND_API_KEY is not set. Load .env.local before running with --create.');

  // Resend requires a recipient at creation time (422 missing_required_field
  // otherwise), so this has to be supplied deliberately rather than defaulted.
  const segment = args.segment === true ? null : args.segment || process.env.RESEND_SEGMENT_ID || null;
  if (!segment) {
    fail(
      '--create needs a segment. Resend will not accept a broadcast without one.\n' +
        '  Pass it explicitly:  npm run newsletter -- --create --segment=<segment-id>\n' +
        '  or set RESEND_SEGMENT_ID in .env.local.\n' +
        '  The draft is still only a draft — it cannot send until you press Send in the dashboard.'
    );
  }

  const body = {
    name: `Issue ${String(issueNumber).padStart(3, '0')} — ${new Date().toISOString().slice(0, 10)}`,
    from: FROM,
    subject,
    html,
    text,
    topic_id: TOPIC_ID,
    segment_id: segment,
  };
  if (REPLY_TO) body.reply_to = REPLY_TO;

  const res = await fetch('https://api.resend.com/broadcasts', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) fail(`Resend rejected the draft (${res.status}): ${JSON.stringify(json)}`);
  return json;
}

/**
 * Counts the audience. Resend returns at most 100 contacts per page (asking
 * for more is a 422), so a single request silently undercounts any list past
 * 100 — follow `has_more` with the `after` cursor until the list is exhausted.
 */
async function audienceStats(segment) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error('RESEND_API_KEY is not set — add it to .env.local.');

  const contacts = [];
  let after = null;
  // Hard stop far above any plausible list size, so a cursor bug cannot loop forever.
  for (let page = 0; page < 1000; page++) {
    const url = new URL('https://api.resend.com/contacts');
    url.searchParams.set('segment_id', segment);
    url.searchParams.set('limit', '100');
    if (after) url.searchParams.set('after', after);

    const res = await fetch(url, { headers: { Authorization: `Bearer ${key}` } });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`Resend rejected the contacts request (${res.status}): ${JSON.stringify(json)}`);

    contacts.push(...(json.data ?? []));
    if (!json.has_more || !json.data?.length) break;
    after = json.data[json.data.length - 1].id;
  }

  const unsubscribed = contacts.filter((c) => c.unsubscribed).length;
  return { total: contacts.length, subscribed: contacts.length - unsubscribed, unsubscribed };
}

// ---------------------------------------------------------------- main

function fail(msg) {
  console.error(`[newsletter] ${msg}`);
  process.exit(1);
}

async function main() {
  // Read-only, so unlike --create it may fall back to the audience id in .env.local.
  if (args.stats) {
    const segment =
      (args.segment !== true && args.segment) || process.env.RESEND_SEGMENT_ID || process.env.RESEND_AUDIENCE_ID;
    if (!segment) fail('--stats needs a segment: pass --segment=<id> or set RESEND_AUDIENCE_ID.');
    const s = await audienceStats(segment).catch((err) => fail(err.message));
    console.log(`\n[newsletter] Audience: ${s.total} contacts — ${s.subscribed} subscribed, ${s.unsubscribed} unsubscribed\n`);
    return;
  }

  const state = loadState();
  const index = loadIndex();
  const picked = selectContent(index, state);
  const { issueNumber, since, lead, alsoNew, archive, blog } = picked;

  const subject = subjectFor(picked);
  const html = renderHtml(picked);
  const text = renderText(picked);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const stem = path.join(OUT_DIR, `issue-${String(issueNumber).padStart(3, '0')}`);
  fs.writeFileSync(`${stem}.html`, html);
  fs.writeFileSync(`${stem}.txt`, text);

  const featured = [lead?.slug, ...alsoNew.map((p) => p.slug), archive?.slug].filter(Boolean);

  console.log(`\n[newsletter] Issue ${issueNumber}${since ? ` — new since ${since}` : ' — no prior issue, running on archive'}`);
  console.log(`  subject : ${subject}`);
  console.log(`  lead    : ${lead ? lead.slug : '(none)'}`);
  console.log(`  also new: ${alsoNew.length ? alsoNew.map((p) => p.slug).join(', ') : '(none)'}`);
  console.log(`  archive : ${archive ? archive.slug : '(none)'}`);
  console.log(`  blog    : ${blog ? blog.slug : '(none)'}`);
  console.log(`  written : ${path.relative(root, stem)}.html / .txt`);

  if (args.create) {
    const draft = await createDraft({ issueNumber, subject, html, text });
    // The draft already exists at this point, so a failed count must never
    // hide its id — report the draft either way.
    const reach = await audienceStats(args.segment || process.env.RESEND_SEGMENT_ID)
      .then((s) => ` to ${s.subscribed} subscribed contacts`)
      .catch(() => '');
    console.log(`  resend  : draft ${draft.id} created and ADDRESSED${reach} — it will not send until you press Send.`);
    console.log(`            https://resend.com/broadcasts/${draft.id}`);
  }

  if (args.record) {
    state.issues.push({
      number: issueNumber,
      date: new Date().toISOString().slice(0, 10),
      subject,
      lead: lead?.slug ?? null,
      featured,
      blog: blog?.slug ?? null,
    });
    saveState(state);
    console.log(`  state   : recorded issue ${issueNumber} in newsletter/issues.json`);
  } else {
    console.log('  state   : not recorded — rerun with --record once the issue is actually sent.');
  }
  console.log('');
}

main().catch((err) => fail(err.stack || err.message));
