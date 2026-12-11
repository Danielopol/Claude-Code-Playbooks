/*
 * Live audience numbers for /advertise, read from the PostHog Query API (HogQL)
 * so the rate card never quotes stale traffic. Replaces vercel-analytics.ts:
 * the site moved to Cloudflare on 2026-11-14 and Vercel's numbers shrink once
 * traffic leaves.
 *
 * Setup: in PostHog, create a personal API key (Settings → Personal API keys)
 * with only the "Query: read" scope, limited to this project, and store it as a
 * Cloudflare secret:
 *
 *   npx wrangler secret put POSTHOG_PERSONAL_API_KEY
 *
 * Never prefix it with NEXT_PUBLIC_: it reads every event in the project.
 *
 * Optional overrides: POSTHOG_PROJECT_ID, POSTHOG_API_HOST (the EU app host,
 * not the /i/ capture host).
 *
 * Without a key every call returns null and the page falls back to the last
 * hand-checked numbers, so a missing or expired key degrades quietly. The page
 * itself is regenerated hourly (`revalidate` in advertise/page.tsx), which is
 * what keeps these queries to a handful per hour.
 *
 * Caveats worth knowing when quoting these numbers:
 * - PostHog runs cookieless here (persistence: 'memory'), so a returning
 *   reader counts as a new visitor on each visit. "Visitors" is closer to
 *   visits than to people.
 * - Data starts on 2026-11-15, the first full day after the migration, so the
 *   window is shorter than 30 days until mid-December and the previous-period
 *   growth figure stays empty until mid-January.
 */

const HOST = process.env.POSTHOG_API_HOST || 'https://eu.posthog.com';
const PROJECT_ID = process.env.POSTHOG_PROJECT_ID || '350248';

const WINDOW_DAYS = 30;
const DAY_MS = 86_400_000;
/** First full day of PostHog data, 2026-11-15 (UTC). */
const DATA_START = Date.UTC(2026, 10, 15);
const TIMEOUT_MS = 20_000;
const ATTEMPTS = 2;

/*
 * Countries advertisers price on. Everything else still counts toward the
 * headline total.
 */
const TIER_ONE = [
  'US', 'GB', 'CA', 'AU', 'DE', 'NL', 'CH', 'SE', 'NO', 'DK', 'IE', 'NZ', 'AT', 'BE', 'FI', 'FR', 'IT', 'ES',
];

/** google.com, google.de, google.com.hk — but not gemini/mail/docs.google.com. */
const GOOGLE_SEARCH = '^(www[.])?google[.][a-z.]+$';

/** Pages that render sponsor cards: playbooks, guides and categories, not their index pages. */
const CARD_PAGES = '^/(playbooks|blog|categories)/.+';

export interface LiveAudience {
  visitors: number;
  pageviews: number;
  /** Percentage points, already rounded; null when the country query failed — never render it as 0%. */
  tier1Share: number | null;
  /** null when the referrer query failed — never render it as 0%. */
  googleShare: number | null;
  /** Share of page views on pages that carry sponsor cards, rounded; null if the query failed. */
  cardPageShare: number | null;
  /** Percent change in visitors against the previous window; null if unknown. */
  growth: number | null;
  since: Date;
  until: Date;
}

type Cell = string | number | null;

async function attempt(query: string, key: string): Promise<Cell[][] | null> {
  const res = await fetch(`${HOST}/api/projects/${PROJECT_ID}/query/`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: { kind: 'HogQLQuery', query } }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

  const body = await res.json();
  return Array.isArray(body?.results) ? (body.results as Cell[][]) : null;
}

async function hogql(label: string, query: string, key: string): Promise<Cell[][] | null> {
  for (let i = 0; i < ATTEMPTS; i++) {
    try {
      return await attempt(query, key);
    } catch (error) {
      console.error(
        `PostHog query (${label}) attempt ${i + 1}/${ATTEMPTS} failed:`,
        error instanceof Error ? error.message : error
      );
      if (i === ATTEMPTS - 1) return null;
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  return null;
}

const stamp = (date: Date) => `toDateTime('${date.toISOString().slice(0, 19).replace('T', ' ')}', 'UTC')`;

const pageviewsBetween = (since: Date, until: Date) =>
  `event = '$pageview' and timestamp >= ${stamp(since)} and timestamp < ${stamp(until)}`;

const num = (value: Cell | undefined) => (typeof value === 'number' ? value : Number(value) || 0);

export async function getLiveAudience(): Promise<LiveAudience | null> {
  const key = process.env.POSTHOG_PERSONAL_API_KEY;
  if (!key) return null;

  /* Whole days only: the window ends at today's UTC midnight, so the numbers
   * don't dip with a half-finished day and stay identical between renders. */
  const until = new Date(Math.floor(Date.now() / DAY_MS) * DAY_MS);
  const since = new Date(Math.max(until.getTime() - WINDOW_DAYS * DAY_MS, DATA_START));
  if (until <= since) return null;

  const where = pageviewsBetween(since, until);
  const previousSince = new Date(since.getTime() - WINDOW_DAYS * DAY_MS);
  const hasPrevious = previousSince.getTime() >= DATA_START;

  const [totals, tier1, google, previous] = await Promise.all([
    hogql(
      'totals',
      `select count(), count(distinct person_id), countIf(match(properties.$pathname, '${CARD_PAGES}')) from events where ${where}`,
      key
    ),
    hogql(
      'tier1',
      `select count(distinct person_id) from events where ${where} and properties.$geoip_country_code in (${TIER_ONE.map((c) => `'${c}'`).join(', ')})`,
      key
    ),
    hogql(
      'google',
      `select count(distinct person_id) from events where ${where} and match(properties.$referring_domain, '${GOOGLE_SEARCH}')`,
      key
    ),
    hasPrevious
      ? hogql('previous', `select count(distinct person_id) from events where ${pageviewsBetween(previousSince, since)}`, key)
      : Promise.resolve(null),
  ]);

  // The totals carry the headline numbers, so without them there is nothing to
  // show. A missing referrer, country or previous window only drops one line.
  const row = totals?.[0];
  if (!row) return null;
  const pageviews = num(row[0]);
  const visitors = num(row[1]);
  if (visitors === 0 || pageviews === 0) return null;

  const previousVisitors = previous?.[0] ? num(previous[0][0]) : 0;

  return {
    visitors,
    pageviews,
    tier1Share: tier1?.[0] ? Math.round((num(tier1[0][0]) / visitors) * 100) : null,
    googleShare: google?.[0] ? Math.round((num(google[0][0]) / visitors) * 100) : null,
    cardPageShare: Math.round((num(row[2]) / pageviews) * 100),
    growth: previousVisitors > 0 ? Math.round(((visitors - previousVisitors) / previousVisitors) * 100) : null,
    since,
    until,
  };
}
