/*
 * Cross-promotion for our own products. Deliberately separate from
 * sponsors.ts and affiliates.ts: these are not paid placements, so they are
 * not labeled Sponsored, never count toward sponsor click reports, and must
 * stay out of playbook MDX, templates, /api/v1, MCP and plugin responses.
 *
 * Blog posts only regenerate on deploy, so keep the copy free of dates and
 * prices. To stop the promo, set `active` to false (or let `until` pass) and
 * redeploy.
 */

export const ILOOVEAI = {
  slug: 'ilooveai',
  name: 'ilooveai',
  url: 'https://ilooveai.com/',
  /** Anchor of the waitlist form on the landing page. */
  joinUrl: 'https://ilooveai.com/#join',
  active: true,
  /** Last day the promo shows (inclusive, YYYY-MM-DD). Checked at build time. */
  until: '2027-06-30',
};

export function isHousePromoActive(today = new Date()): boolean {
  if (!ILOOVEAI.active) return false;
  return today <= new Date(ILOOVEAI.until + 'T23:59:59Z');
}

/** Outbound link with UTM tags, so signups can be traced back to the placement. */
export function housePromoHref(placement: string): string {
  const u = new URL(ILOOVEAI.joinUrl);
  u.searchParams.set('utm_source', 'claudecodehq.com');
  u.searchParams.set('utm_medium', 'crosspromo');
  u.searchParams.set('utm_campaign', 'ilooveai-waitlist');
  u.searchParams.set('utm_content', placement);
  return u.toString();
}

export interface PromoCopy {
  heading: string;
  body: string;
}

const BODY =
  'ilooveai is a new app from the team behind this site: short, graded missions built from real office work. You do the task with the AI tool you already use (ChatGPT, Claude, Gemini or Copilot), get a score and a note on what to fix, and build a skill map you can show your manager. It is in private beta, so for now there is a waitlist.';

/*
 * Blog posts that get the promo, matched on slug, first match wins. Only
 * office-worker audiences: developer posts and the health, ADHD and wellness
 * guides are left out on purpose. Posts that match nothing show no promo.
 */
const RULES: [RegExp, string][] = [
  [/practice-ai-skills-at-work/, ''], // carries its own call to action
  [/can-recruiters-tell/, ''], // for job seekers, not the HR audience /recruiters/ matches below
  [/resume-cv|job-seekers/, 'Show employers you can actually use AI'],
  [/recruiters|-hr$/, 'Practice AI on real HR tasks, ten minutes a day'],
  [/consultants/, 'Practice AI on real consulting tasks, ten minutes a day'],
  [/project-managers|product-managers/, 'Practice AI on real project work, ten minutes a day'],
  [/data-analysts|claude-skills-excel|claude-skills-reports|csv-to-insights/, 'Practice AI on real spreadsheet and reporting tasks'],
  [/accountants|tax-season|invoice-processing/, 'Practice AI on real finance and accounting tasks'],
  [/will-ai-replace-financial-analysts|finance-curriculum/, 'Practice AI on real finance tasks, ten minutes a day'],
  [/marketing-teams|social-media|cold-email|repurpose-blog/, 'Practice AI on real marketing tasks, ten minutes a day'],
  [/sales-teams|customer-success/, 'Practice AI on real sales and customer tasks'],
  [/legal|compliance/, 'Practice AI on real office tasks, ten minutes a day'],
  [/small-business|freelancers|solopreneurs/, 'Practice AI on the work that runs your business'],
  [/executive|meetings|inbox-zero|claude-skills-calendar/, 'Get faster at AI on the office work you already do'],
  [/students/, 'Get work-ready with AI before your first job'],
  [/beginners-guide|skills-no-code|build-claude-skills-no-code|personal-assistant|life-automation-audit|automate-workflow|claude-code-vs-chatgpt-vs-gemini/, 'Get better at AI on the work you actually do'],
];

/** Promo copy for a blog post, or null when the post should not carry one. */
export function getBlogPromo(slug: string): PromoCopy | null {
  if (!isHousePromoActive()) return null;
  const match = RULES.find(([pattern]) => pattern.test(slug));
  if (!match || !match[1]) return null;
  return { heading: match[1], body: BODY };
}

export const GETTING_STARTED_PROMO: PromoCopy = {
  heading: 'New to AI at work, not just to Claude?',
  body: 'Installing the tool is step one. Getting good at briefing it, checking its answers and knowing what not to hand over takes practice. ilooveai, a new app from the team behind this site, turns that into ten-minute graded missions built from real office tasks. It works with whichever AI tool you use, and the beta has a waitlist.',
};
