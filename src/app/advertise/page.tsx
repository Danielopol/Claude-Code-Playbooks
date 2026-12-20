import { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import Link from 'next/link';
import { Megaphone, Check, ShieldCheck, AlertTriangle } from 'lucide-react';
import { AdvertiseForm } from '@/components/AdvertiseForm';
import { getAllPlaybooks } from '@/lib/playbooks';
import { internalBlogPosts } from '@/lib/blog-internal';
import { getLiveAudience } from '@/lib/posthog-analytics';

/* The numbers are queried from PostHog each time the page regenerates
 * (src/lib/posthog-analytics.ts). Hourly keeps it to a few queries an hour,
 * and the windows end at midnight UTC, so a render's output only changes when
 * the day does. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Advertise | Claude Code Playbooks',
  description: 'Put your tool in front of professionals who use Claude to get real work done. Tool listings, category and site-wide sponsorships, sponsored articles and sponsored links — clearly labeled, reviewed for fit.',
  alternates: {
    canonical: '/advertise',
  },
  openGraph: {
    title: 'Advertise | Claude Code Playbooks',
    description: 'Tool listings, category and site-wide sponsorships, sponsored articles and sponsored links on Claude Code Playbooks.',
    url: 'https://www.claudecodehq.com/advertise',
    type: 'website',
    images: [{ url: 'https://www.claudecodehq.com/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advertise | Claude Code Playbooks',
    description: 'Tool listings, category and site-wide sponsorships, sponsored articles and sponsored links on Claude Code Playbooks.',
    images: ['https://www.claudecodehq.com/og-image.jpg'],
  },
};

/*
 * Shown when the PostHog API is unreachable or POSTHOG_PERSONAL_API_KEY is not
 * set (see src/lib/posthog-analytics.ts). Pulled from PostHog on 2026-12-11 for
 * the 26 full days Nov 15 – Dec 10, 2026; refresh if it is ever load-bearing
 * for long. There is no growth figure: PostHog has no data before Nov 14.
 *
 * The tier-1 figure stays next to the total on purpose, so advertisers can see
 * how much of the audience is outside their markets.
 */
const FALLBACK_AUDIENCE = {
  period: 'Nov 15 – Dec 10, 2026',
  growth: null as string | null,
  visitors: '32.5K',
  pageviews: '42.4K',
  tier1Share: '52%',
  googleShare: '55%',
  // Share of page views on playbook, guide and category pages, the pages that
  // carry sponsor cards.
  cardPageShare: 89,
};

// Approximate share of page views by topic, from PostHog paths mapped to topics
// for Nov 15 – Dec 10, 2026. PostHog has no notion of our topics, and about 40%
// of playbook views sit in a long tail that was split by playbook count, so
// these stay hand-maintained and approximate.
const AUDIENCE = {
  topics: [
    { name: 'Academic research & education', share: 17 },
    { name: 'Writing, content & creative', share: 15 },
    { name: 'Consulting & strategy', share: 14 },
    { name: 'Career & HR', share: 13 },
    { name: 'Developer tools', share: 10 },
    { name: 'Productivity & knowledge', share: 7 },
    { name: 'Finance, private equity & investing', share: 6 },
    { name: 'Health & wellness', share: 4 },
  ],
};

/*
 * Awaiting this during a render lowers that render's revalidate time from an
 * hour to a minute; the cached value itself is unused. The deploy build has no
 * PostHog key, so every deploy prerenders the fallback numbers, and without
 * this they would stay up for an hour.
 */
const retrySoon = unstable_cache(async () => true, ['advertise-fallback-retry'], { revalidate: 60 });

const linkClass = 'text-[#22d3ee] hover:underline';

// Bookings made by this date get the founding prices below.
const FOUNDING_DEADLINE = 'Dec 31, 2026';

// Cards only render on playbook, guide and category pages. Their share of the
// page-view total is measured in PostHog, not estimated.
//
// Prices follow TrustMRR's rate per visitor, scaled to our traffic: about $9
// per 1,000 views of the pages that carry the card for an exclusive slot, about
// half that for a rotating one. Category tiers are set by each topic's monthly
// views (see AUDIENCE); Finance sits above its tier because its advertisers
// pay more per click.
function getPlacements(pageviews: string, cardPageShare: number): {
  name: string;
  price: string;
  term: string;
  offer?: string;
  blurb: string;
  includes: React.ReactNode[];
  featured?: boolean;
}[] {
  return [
    {
      name: 'Tool Listing',
      price: '$199',
      term: 'one-time · 12 months',
      offer: 'Founding price: $149 for the first 10 listings',
      blurb: 'For tools our readers can use alongside Claude.',
      includes: [
        <>
          Listed in our <Link href="/tools" className={linkClass}>tools directory</Link> with your
          logo, description and link
        </>,
        'Featured on every category page in your tool’s topic',
        'Labeled Sponsored, reviewed for fit before you pay',
      ],
    },
    {
      name: 'Category Sponsor',
      price: 'From $19',
      term: 'per month · billed monthly, cancel anytime',
      blurb: 'Reach the readers of one topic.',
      includes: [
        'Your card on every playbook, guide and category page in one topic',
        'One sponsor per topic',
        '$59/mo: Writing & creative, Consulting & strategy, Academic research, Career & HR, Developer tools',
        '$49/mo: Finance & investing',
        '$39/mo: Productivity & knowledge',
        '$19/mo: Health & wellness, Legal & compliance',
        '3 months prepaid: 10% off ($159, $132, $105 or $51)',
        'Monthly click report',
      ],
    },
    {
      name: 'Site-wide Sponsor',
      price: '$149',
      term: 'per month · billed monthly, cancel anytime',
      offer: 'Founding rate: $112/mo for your first 3 months',
      blurb: 'Reach readers across the whole site.',
      includes: [
        'One of 10 site-wide cards. Each page shows up to 4, drawn from all 10, and the order changes on every page view so each sponsor leads equally often',
        `Your card on every playbook, guide and category page, above category sponsors: about ${cardPageShare}% of our ${pageviews} monthly page views`,
        'Every topic, including Finance & investing',
        '3 months prepaid: $402, 10% off',
        'Monthly click report',
      ],
      featured: true,
    },
    {
      name: 'Sponsored Article',
      price: '$350',
      term: 'one-time · prepaid',
      blurb: 'One clearly labeled article about your product.',
      includes: [
        'Labeled Sponsored at the top, with rel="sponsored" on paid links',
        'If we haven’t tried the product ourselves, the article says so',
        'We write it. If you send a draft, we edit it heavily, at the same price',
        'No promised verdict, ranking or SEO value',
        'At most two sponsored articles a month',
        'Publish date agreed before you pay; full refund if we decide not to publish',
      ],
    },
    {
      name: 'Sponsored Link',
      price: '$150',
      term: 'one-time · 12 months, prepaid',
      blurb: 'One labeled mention of your product inside one of our existing blog guides.',
      includes: [
        'One short sentence marked Sponsored, with a rel="sponsored" link',
        'Our own blog guides only, never playbooks',
        'We write the sentence and approve both the product and the page',
        'At most one paid link per guide',
        'No promised ranking or SEO value',
      ],
    },
  ];
}

const STEPS = [
  { title: 'Apply', body: 'Tell us about your tool. Takes two minutes.' },
  { title: 'We review fit', body: 'We reply within 3 business days, yes or no.' },
  { title: 'You pay', body: 'If it’s a match, we send a payment link.' },
  { title: 'You go live', body: 'Within 5 business days of payment. Articles on the date we agreed.' },
];

const RULES = [
  'Every paid placement is labeled Sponsored.',
  'Sponsored links carry rel="sponsored". We don’t sell dofollow or unlabeled links.',
  'We keep editorial control of sponsored articles and links and can turn down any product, page or draft. Paid mentions can go in our own blog guides, marked Sponsored, never in playbooks.',
  'Payment never changes which playbooks we publish, how we describe them, or where they rank on the site.',
  'We review every application and turn down tools that aren’t a fit for our readers. You only pay after approval.',
  'Sponsor copy can’t claim or imply endorsement by Anthropic. This site is independent and not affiliated with Anthropic.',
];

const compact = (value: number) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value);

function formatRange(since: Date, until: Date): string {
  const day = (date: Date, withYear = false) =>
    date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      ...(withYear && { year: 'numeric' }),
    });

  return `${day(since)} – ${day(until, true)}`;
}

export default async function AdvertisePage() {
  const playbookCount = Math.floor(getAllPlaybooks().length / 100) * 100;
  const guideCount = internalBlogPosts.length;

  // Falls back to the last hand-checked numbers if the API is unreachable.
  const live = await getLiveAudience();
  if (!live) await retrySoon();

  const stats = [
    { value: live ? compact(live.visitors) : FALLBACK_AUDIENCE.visitors, label: 'monthly visitors' },
    { value: live ? compact(live.pageviews) : FALLBACK_AUDIENCE.pageviews, label: 'monthly page views' },
    {
      value: live?.tier1Share != null ? `${live.tier1Share}%` : FALLBACK_AUDIENCE.tier1Share,
      label: 'from the US, UK, Canada, Australia & Western Europe',
    },
    {
      value: live?.googleShare != null ? `${live.googleShare}%` : FALLBACK_AUDIENCE.googleShare,
      label: 'arrive from Google search',
    },
  ];

  const placements = getPlacements(stats[1].value, live?.cardPageShare ?? FALLBACK_AUDIENCE.cardPageShare);

  // `until` is the midnight that ends the last full day, so show the day before.
  const period = live
    ? formatRange(live.since, new Date(live.until.getTime() - 1))
    : FALLBACK_AUDIENCE.period;
  const growth = live
    ? live.growth !== null && `${live.growth >= 0 ? '+' : ''}${live.growth}% on the previous 30 days`
    : FALLBACK_AUDIENCE.growth;

  return (
    <div className="container mx-auto py-12 max-w-4xl">
      <h1 className="text-2xl md:text-3xl font-bold mb-3 flex items-center gap-3">
        <Megaphone className="h-6 w-6 text-[#22d3ee]" />
        Advertise on Claude Code Playbooks
      </h1>
      <p className="text-muted-foreground text-lg mb-10 max-w-3xl">
        Put your tool in front of people who use Claude to get real work done: researchers,
        consultants, analysts, writers and operators. {playbookCount.toLocaleString('en-US')}+ playbooks
        and {guideCount} guides, found mostly through search by people looking for a way to do a
        specific job.
      </p>

      {/* Audience */}
      <section className="mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="p-4 bg-[#161b22] border border-[#30363d] rounded-lg">
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground/70 mt-3">
          PostHog, {period}.{growth && ` ${growth}.`} We count visits without cookies, so a
          returning reader counts as a new visitor each time.
        </p>
      </section>

      <section className="mb-12 grid gap-6 md:grid-cols-[1fr_minmax(0,18rem)]">
        <div>
          <h2 className="text-lg font-semibold mb-4">What our readers come for</h2>
          <div className="space-y-3">
            {AUDIENCE.topics.map((topic) => (
              <div key={topic.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground">{topic.name}</span>
                  <span className="text-muted-foreground tabular-nums">{topic.share}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#21262d]">
                  <div
                    className="h-1.5 rounded-full bg-[#22d3ee]"
                    style={{ width: `${(topic.share / AUDIENCE.topics[0].share) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/70 mt-3">
            Approximate share of page views by topic. The rest goes to the homepage, search and
            general guides.
          </p>
        </div>
        <div className="p-5 bg-[#0d1117] border border-[#f97316]/30 rounded-lg self-start">
          <h3 className="text-sm font-semibold text-[#f97316] mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Check the fit first
          </h3>
          <p className="text-sm text-muted-foreground">
            Most of our readers aren&apos;t software engineers. If your product is built mainly for
            developers, we&apos;re probably not your best channel, and we&apos;ll say so rather than take
            your money.
          </p>
        </div>
      </section>

      {/* Placements */}
      <section className="mb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-lg font-semibold">Placements</h2>
          <Link href="/tools" className={`text-sm ${linkClass}`}>
            Browse the tools directory &rarr;
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {placements.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col p-5 rounded-lg border bg-[#161b22] md:last:odd:col-span-2 ${
                p.featured ? 'border-[#22d3ee]/60' : 'border-[#30363d]'
              }`}
            >
              <h3 className="font-semibold text-foreground">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4">{p.blurb}</p>
              <div className="text-2xl font-bold text-foreground">{p.price}</div>
              <div className="text-xs text-muted-foreground mb-3">{p.term}</div>
              {p.offer && (
                <div className="text-xs font-medium text-[#22c55e] bg-[#22c55e]/10 rounded px-2 py-1 mb-3 self-start">
                  {p.offer}
                </div>
              )}
              <ul className="space-y-2 text-sm text-muted-foreground mb-5 flex-1">
                {p.includes.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <Check className="h-4 w-4 text-[#22c55e] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#apply"
                className={`text-center text-sm font-medium rounded-md px-4 py-2 transition-colors ${
                  p.featured
                    ? 'bg-[#22d3ee] text-[#0d1117] hover:bg-[#22d3ee]/90'
                    : 'bg-[#21262d] text-foreground hover:bg-[#30363d]'
                }`}
              >
                Apply
              </a>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground/70 mt-3">
          Founding prices apply to bookings made by {FOUNDING_DEADLINE}. Traffic figures are
          measured in PostHog since Nov 14, 2026, when the site moved off Vercel Analytics. The
          share of page views on pages that carry sponsor cards is measured, not estimated.
        </p>
      </section>

      {/* How it works */}
      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-4">How it works</h2>
        <ol className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#f97316] text-[#0d1117] text-sm font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <div className="font-medium text-foreground text-sm">{step.title}</div>
                <div className="text-sm text-muted-foreground">{step.body}</div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Rules */}
      <section className="mb-12 p-5 bg-[#161b22] border border-[#30363d] rounded-lg">
        <h2 className="text-base font-semibold mb-3 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#22d3ee]" />
          How we keep sponsorship honest
        </h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {RULES.map((rule) => (
            <li key={rule} className="flex gap-2">
              <Check className="h-4 w-4 text-[#22d3ee] shrink-0 mt-0.5" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground mt-4 pt-4 border-t border-[#30363d]">
          Have a workflow you think belongs in the directory on its merits? Submitting a playbook
          is free and always will be. Use the <strong className="text-foreground">Add New Playbook</strong>{' '}
          card on the <Link href="/" className={linkClass}>homepage</Link>.
        </p>
      </section>

      {/* Apply */}
      <section id="apply" className="scroll-mt-20">
        <h2 className="text-lg font-semibold mb-1">Apply</h2>
        <p className="text-sm text-muted-foreground mb-5">
          Prefer email? Write to{' '}
          <a href="mailto:valentin.marin83@gmail.com" className={linkClass}>valentin.marin83@gmail.com</a>.
        </p>
        <div className="p-5 bg-[#161b22] border border-[#30363d] rounded-lg">
          <AdvertiseForm />
        </div>
      </section>
    </div>
  );
}
