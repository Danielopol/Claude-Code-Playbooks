# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Claude Code Playbooks is a Next.js 15 website that hosts copy-paste workflows for Claude Code users. It's a content-driven site where playbooks are authored as MDX files with frontmatter metadata.

## Commands

```bash
npm run dev     # Start development server on http://localhost:3000
npm run build   # Production build
npm run lint    # Run ESLint
npm run cf:build   # Cloudflare build (OpenNext) into .open-next/
npm run cf:preview # Serve that build locally as a Worker on :8787
npm run deploy     # Manual cf:build + deploy (needs `npx wrangler login`); normally GitHub Actions deploys
```

### Hosting (Cloudflare Workers via OpenNext)
- Config: `wrangler.jsonc`, `open-next.config.ts`. ISR cache in R2 (`claude-code-playbooks-opennext-cache`), revalidation queue in a Durable Object
- `enableCacheInterception` (`open-next.config.ts`) answers cached pages before the Next.js server loads, which is most of the Worker's CPU time. Cache hits show `x-opennext-cache: HIT`. Home and `/playbooks` are static: `src/middleware.ts` rewrites their `?page=`/`?category=` URLs to prebuilt pages under `src/app/listing/` (public `/listing/*` 404s), and only `?q=` searches render per request (`/listing/search`). Page numbers past the end 404. Each deploy starts a fresh page cache, so batch deploys when you can
- A Worker has no project filesystem. `src/lib/playbooks.ts` reads MDX/templates from disk when it can, else through the ASSETS binding: templates from `/templates/`, MDX from `/_content/` (copied by `scripts/cloudflare-assets.mjs`, 404'd for the public by `src/middleware.ts`). Don't add new runtime `fs` reads elsewhere
- `next.config.ts` `headers()` don't reach static assets; static-path headers live in `public/_headers`
- Analytics: PostHog (`src/components/PostHogInit.tsx`, `track` from `src/lib/analytics.ts`, `trackServer` for server events). Needs `NEXT_PUBLIC_POSTHOG_KEY` at build time. Production builds send browser events through `/ingest` (reverse proxy to PostHog EU in `cloudflare-worker.ts`, the Worker entry that wraps OpenNext) so ad blockers don't drop them
- Deploys: `.github/workflows/deploy-cloudflare.yml` builds on Linux and deploys on every push to `master` / `cloudflare-migration` (repo secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`). Vercel no longer serves the site
- Routes for `www.claudecodehq.com/*` and `claudecodehq.com/*` are declared in `wrangler.jsonc`; both DNS records must stay proxied (orange cloud). Rollback to Vercel = grey-cloud them
- Server secrets (`RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, `OPENAI_APPS_CHALLENGE_TOKEN`, `PLAYBOOK_REVIEW_TOKEN`) are Worker secrets. Never put private values in `.env.local` before a local `cf:build`: OpenNext bundles `.env*` files into the Worker
- OpenNext doesn't fully support Windows builds; prefer the GitHub Actions deploy

## Architecture

### Content System
- Playbooks are MDX files in `src/content/playbooks/`
- Each playbook has YAML frontmatter defining: title, description, seoHook, targetAudience, exampleUseCase, category, difficulty, timeToSetup, author, tags, createdAt
- `src/lib/playbooks.ts` reads MDX files at build time using `gray-matter` and extracts CLAUDE.md templates from code blocks
- Categories are defined in `src/lib/categories.ts` with 9 categories across 7 verticals

### Type System
- `src/types/playbook.ts` defines `Playbook`, `PlaybookFrontmatter`, `Category` (union type), and `Difficulty` types
- Category type must match one of the predefined category IDs

### Routing (App Router)
- `/` - Homepage with featured playbooks and category grid
- `/playbooks` - Browse all playbooks with search/filter
- `/playbooks/[slug]` - Individual playbook page (static generation via `generateStaticParams`)
- `/categories/[category]` - Filtered playbooks by category
- `/api/subscribe` - Newsletter subscription endpoint
- `/api/submissions/publish` - Opened by the "Publish" button in submission emails. Confirms, then starts the Claude scheduled task "Review playbook submission" (`src/lib/submission-review.ts`), which assesses the submission and asks the owner before converting. The button only appears when `PLAYBOOK_REVIEW_TOKEN` is set; that token also signs the links
- `/api/v1/*` - Public read-only JSON API for the CLI and other tools (shared helpers in `src/lib/api.ts`):
  - `/api/v1` - Discovery document listing the endpoints
  - `/api/v1/playbooks?q=&category=&difficulty=&tag=&limit=&offset=` - Search/list (the only dynamic route; CDN-cached per query)
  - `/api/v1/playbooks/[slug]` - One playbook with its template inline (ISR like `/playbooks/[slug]`: rendered on first request, cached a day; unknown slugs 404)
  - No `OPTIONS` exports on these routes: they make Next treat the route as non-static and the ISR route 500s

### MCP server (`/api/mcp`)
- Remote MCP server (Streamable HTTP) built on `@modelcontextprotocol/server` v2: route in `src/app/api/mcp/route.ts`, tools in `src/lib/mcp.ts`
- Tools: `search_playbooks`, `get_playbook` (returns the template plus where to save it; the client writes the file), `list_categories`. Same data and ranking as `/api/v1`
- Stateless per request; serves both 2026-07-28 clients and 2025-era clients (stateless `initialize` fallback; GET/DELETE answer 405)
- Users add it with `claude mcp add --transport http claude-code-playbooks https://www.claudecodehq.com/api/mcp`
- Public docs at `/mcp` (`src/app/mcp/page.tsx`), used as the documentation URL for directory listings. Keep its tool list and parameters in step with `src/lib/mcp.ts`

### ChatGPT plugin (`chatgpt-plugin/`)
- Packages the MCP server for the ChatGPT and Codex plugin directory. `npm run plugin:build` checks the manifest against OpenAI's limits and writes the zip to `chatgpt-plugin/dist/`. Submission steps are in `chatgpt-plugin/README.md`
- The plugin uses `/api/plugin/mcp`, which has the same tools as `/api/mcp` but only serves the playbooks in `src/content/plugin-catalog.json`. Regenerate that file with `npm run license:audit` instead of editing it; new playbooks stay out of the plugin until then
- OpenAI requires `readOnlyHint`, `destructiveHint` and `openWorldHint` to be explicit on every tool, and plugins must not serve ads: never add sponsor or affiliate content to MCP tool responses
- `/.well-known/openai-apps-challenge` serves the domain verification token from the `OPENAI_APPS_CHALLENGE_TOKEN` env var and returns 404 when it is unset

### Claude Connectors Directory (`claude-connector/`)
- `claude-connector/README.md` holds the draft listing for `/api/mcp`, field by field in portal order, plus the open decisions (name, permanent slug, endpoint). Keep its tool list, counts and example prompts in step with `src/lib/mcp.ts` and `/mcp`

### CLI (`cli/`)
- Standalone zero-dependency npm package `ccplaybooks` (plain ESM `.mjs`, Node 18.17+), not part of the Next build. It only talks to `/api/v1`, so API response changes must stay backward compatible.
- `cd cli && npm test` runs the `node:test` suite (fake fetch, temp dirs, no network)
- Point it at a local server: `CCPLAYBOOKS_API_URL=http://localhost:3000/api/v1 node cli/bin/ccplaybooks.mjs search excel`
  - `/api/v1/categories` - Categories with playbook counts (static)
  - Treat response shapes as a public contract: add fields freely, but rename or remove only in a new `/api/v2`

### UI Components
- Uses shadcn/ui (new-york style) with components in `src/components/ui/`
- Tailwind CSS v4 with CSS variables for theming (oklch colors)
- Custom components: PlaybookCard, CategoryBadge, DifficultyBadge, CopyButton, SearchBar, Newsletter
- Footer badge band (`src/components/BadgeBand.tsx`): to add a directory badge, add an entry to `src/lib/directory-badges.ts` with the link and image address exactly as in the directory's badge code

### Path Aliases
- `@/*` maps to `./src/*` (configured in tsconfig.json)

## Adding a New Playbook

### Security scan (GitHub skills): do this before step 1 and again after step 2

Every playbook converted from a GitHub skill or repo is scanned with NVIDIA SkillSpector. The tool is installed outside this project at `D:/DIRECTORY/Claude Code/tools/` and is run through a wrapper, never directly:

```bash
python "D:/DIRECTORY/Claude Code/tools/scan-skill.py" <github-url-or-path> [--recursive]
```

1. **Before writing anything**, scan the upstream repo or skill folder. This catches bundled scripts, lockfiles and installers that the template alone doesn't show. The wrapper accepts repo, `/tree/` and `/blob/` URLs. Use `--recursive` for a folder of skills (32 max; the wrapper warns if any were omitted).
2. **After the template and MDX exist**, scan `public/templates/{slug}.md`, and the `.mdx` too if it contains install commands.

How to handle the result:

- The wrapper is static-only (`--no-llm`). Don't enable semantic analysis, because it needs a provider API key and sends text to a third party; that is the owner's decision.
- Look at the scanner's verdict first (SAFE, CAUTION, DO_NOT_INSTALL), not just finding counts. Most HIGH findings are keyword false positives (`.env`, "credentials", `rm -rf` in docs), so read each HIGH in context.
- **Stop and ask the owner** on any CRITICAL finding, any DO_NOT_INSTALL verdict, or any HIGH that survives that read.
- A "PARTIAL COVERAGE" result is not a clean pass, and a clean scan is never proof of safety. Say both in your summary.
- Report findings. Don't edit, noindex or delete a playbook because of one unless the owner says so.
- Tweet- and article-sourced playbooks aren't covered by this rule; offer the scan on the generated template instead of assuming.
- Raw reports and clones go to `D:/DIRECTORY/Claude Code/security-scans/`, outside the project so they are never published. The full 2026-11-16 baseline scan of all playbooks is `security-scans/REPORT.md`.

### 1. Create the template file

Create `public/templates/{slug}.md` with the raw CLAUDE.md template content — no frontmatter, no wrapper, just the template text that users will download.

### 2. Create the MDX file

Create `src/content/playbooks/{slug}.mdx` where `{slug}` matches the template filename:

```mdx
---
title: "Playbook Title"
description: "Short description"
seoHook: "A compelling 1-2 sentence hook explaining the problem this playbook solves — written to engage the reader emotionally or practically."
targetAudience: "persona1, persona2, persona3"
exampleUseCase: "\"Example user prompt\" → What the playbook produces in response"
category: "file-organization"  # Must match a Category type
difficulty: "beginner"         # beginner | intermediate | advanced
timeToSetup: "5 minutes"
author: "community"
sourceUrl: "https://..."       # URL where the playbook content originated (if provided)
tags: ["tag1", "tag2"]
createdAt: "2026-01-09"
---

## What This Does

Brief explanation of what this playbook helps the user accomplish.

---

## Quick Start

### Step 1: Create a Project Folder

...setup instructions...

### Step 2: Download the Template

Click **Download** above, then move the file...

### Step 3: Start Working

...how to start using it...
```

### Required: SEO Hook, Target Audience & Example Use Case

Every playbook **must** include these three frontmatter fields. They render as a prominent section on the playbook page (between the tags and the CLAUDE.md Template download):

- **`seoHook`**: A compelling 1-2 sentence hook that describes the problem this playbook solves. Write it to resonate emotionally or practically with the target user. Example: `"Finding the right papers in a sea of millions of publications is like searching for needles in a haystack — and missing one key study can undermine your entire thesis or research project."`
- **`targetAudience`**: A comma-separated list of personas who benefit from this playbook. Displayed as "**Who it's for:** ...". Example: `"graduate students, research assistants, professors, science journalists, systematic reviewers"`
- **`exampleUseCase`**: A concrete before → after example showing what a user might ask and what the playbook produces. Use the format `"user prompt" → result description`. Example: `"\"Find recent papers on transformer architectures for protein folding\" → Curated list of 15 high-impact papers with relevance scores, methodology summaries, and key findings synthesized"`

### 3. Enrich the MDX with template insights

After creating the MDX and template files, scan the template (`public/templates/{slug}.md`) for useful contextual sections and add them to the MDX content. Look for:

- **Tips** and **best practices** (e.g., "Tips for Best Results", "Pro Tips")
- **Limitations** and **caveats** (e.g., "Known Limitations", "Important Notes")
- **Examples** (e.g., example commands, sample inputs/outputs, use cases)
- **Supported formats/platforms** (e.g., "Supported Languages", "Compatible Formats")
- **Prerequisites details** (e.g., required tools with install commands, API keys needed)
- **Troubleshooting** guidance

Extract these passages and add them as additional sections in the MDX (after Quick Start), such as `## Tips & Best Practices`, `## Limitations`, `## Examples`, etc. Do NOT copy the entire template — only the informational sections that help users understand what to expect before downloading.

### 4. Update personas for the "For You" page

After creating a new playbook, check if its `category` is already covered by a persona in `src/lib/personas.ts`. If not:

1. **If an existing persona is a natural fit**, add the category to that persona's `categories` array.
2. **If a new persona is needed** (e.g., a new professional vertical with 5+ playbooks), add a new entry to the `personas` array following the existing format — with `id`, `name`, `title`, `description`, `seoDescription`, `icon`, and `categories`.
3. **If the category already appears in a persona's `categories` array**, no changes are needed.

Every category used by playbooks should appear in at least one persona's `categories` array so the playbooks are discoverable on `/for/[persona]` pages.

### Optional: `noindex: true`

Setting `noindex: true` in the frontmatter keeps the playbook live but emits `robots: noindex, follow`, drops it from `sitemap.xml`, and keeps it out of the `/for/[persona]` previews. It is set on playbooks Google reported as "Crawled - currently not indexed" whose main content is republished from a source Google consistently declines to index (September 2026 Search Console audit). Don't set it on new playbooks by default.

### Optional: `ownWork: true`

Set `ownWork: true` only on playbooks the site owner wrote, with no `sourceUrl`. It lets the ChatGPT plugin serve them under the site's own terms (quoting with attribution and a link back, per `/licensing`). Never set it on a playbook copied or adapted from someone else's work, and never guess: ask the owner. Leave `author` empty or set it to "Claude Code Playbooks": the audit ignores the marker if the playbook has a `sourceUrl`, any other `author`, or a `license:` line in its template. Run `npm run license:audit` afterwards to add it to the plugin catalog.

### Important rules for MDX content

- **Source URL is required when a URL is provided.** If the user provides a URL as the source for a playbook (a gist, repo, blog post, etc.), you MUST add `sourceUrl: "the-url"` to the MDX frontmatter. This renders a "Source" button on the playbook page linking to the original content. Never omit it when the origin URL is known.
- **DO NOT** include a "The CLAUDE.md Template" section or embed the template content in the MDX file. The template is served separately from `public/templates/{slug}.md` via the Download/Copy buttons on the playbook page. Embedding it inline is redundant.
- The MDX file should only contain: a "What This Does" overview, setup instructions (Quick Start), enrichment sections (Tips, Examples, Limitations extracted from the template), and optionally Troubleshooting.
- The build system reads the template from `public/templates/{slug}.md`. It falls back to extracting from the first markdown code block in the MDX only if no template file exists — but prefer always creating the separate template file.

## Adding a Blog Post from URL

When the user provides a blog post URL:

1. Fetch the URL using `WebFetch` and extract these fields from the page content:
   - **title**: The article title
   - **description**: A concise summary of the article (1-2 sentences)
   - **category**: One of `agent | mcp | tutorial | guide | news`
   - **difficulty**: One of `basic | intermediate | advanced`
   - **readingTime**: Estimated reading time as a number (e.g. `10`)
   - **tags**: Relevant keywords, semicolon-separated (e.g. `"plan mode; assistant; workflow"`)
   - **thumbnailType**: One of `agent | mcp | template | skill | default`
   - **thumbnailTitle**: Short 2-3 word label for the thumbnail
   - **featured**: `true` or `false`
   - **url**: The original URL provided by the user
   - **createdAt**: Today's date in `YYYY-MM-DD` format
   - Note: `id` is auto-derived from the title by the script (slugified, max 50 chars)

2. Run the add script with the extracted JSON (on Windows, use double quotes and escape inner quotes):
   ```bash
   npm run blog:add -- "{\"title\":\"...\",\"description\":\"...\",\"category\":\"...\",\"difficulty\":\"...\",\"readingTime\":\"10\",\"url\":\"...\",\"featured\":false,\"thumbnailType\":\"...\",\"thumbnailTitle\":\"...\",\"tags\":\"tag1; tag2\",\"createdAt\":\"YYYY-MM-DD\"}"
   ```

3. This updates both `src/Blog.xlsx` and regenerates `src/lib/blog.ts`.

To regenerate `blog.ts` from Excel without adding a new post: `npm run blog:sync`

## Adding an Internal Blog Post (hosted on the site)

Internal blog posts are real React pages at `src/app/blog/<slug>/page.tsx`. They open as full pages on the site instead of linking externally, which boosts SEO.

### 1. Add metadata to `src/lib/blog-internal.ts`

Add an entry to the `internalBlogPosts` array:

```ts
{
  id: 'my-post-slug',
  slug: 'my-post-slug',
  title: 'My Blog Post Title',
  description: 'A concise 1-2 sentence summary.',
  category: 'guide',           // agent | mcp | tutorial | guide | news
  difficulty: 'intermediate',  // basic | intermediate | advanced
  readingTime: '8 min read',
  featured: false,
  thumbnailType: 'default',    // agent | mcp | template | skill | default
  thumbnailTitle: 'Short Label',
  tags: ['tag1', 'tag2'],
  createdAt: '2026-04-04',
  author: 'Author Name',       // optional
},
```

### 2. Create the page

Create `src/app/blog/my-post-slug/page.tsx`:

```tsx
import { Metadata } from 'next';
import { BlogPostLayout } from '@/components/BlogPostLayout';

export const metadata: Metadata = {
  title: 'My Blog Post Title | Claude Code Playbooks Blog',
  description: 'A concise 1-2 sentence summary.',
  alternates: { canonical: '/blog/my-post-slug' },
  openGraph: {
    title: 'My Blog Post Title',
    description: 'A concise 1-2 sentence summary.',
    url: 'https://www.claudecodehq.com/blog/my-post-slug',
    type: 'article',
  },
};

export default function MyPostPage() {
  return (
    <BlogPostLayout
      title="My Blog Post Title"
      description="A concise 1-2 sentence summary."
      category="guide"
      difficulty="intermediate"
      readingTime="8 min read"
      createdAt="2026-04-04"
      tags={['tag1', 'tag2']}
      author="Author Name"
      slug="my-post-slug"
    >
      {/* Write your blog post as normal JSX */}
      <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4 border-b border-[#30363d] pb-2">
        Section Heading
      </h2>
      <p>
        Your blog post content here. Use any React components, images, or layouts you want.
      </p>
    </BlogPostLayout>
  );
}
```

### 3. How it works

- The slug in `blog-internal.ts` must match the folder name under `src/app/blog/`
- Internal posts are automatically merged with external posts in the blog listing
- Internal posts open on the site; external posts still open in a new tab
- The `BlogPostLayout` component provides consistent header, metadata, JSON-LD, and footer
- The body is regular JSX — full freedom for components, images, embeds, etc.

### Key differences from external posts

| | External (Excel) | Internal (TSX page) |
|---|---|---|
| Storage | `src/Blog.xlsx` → `src/lib/blog.ts` | `src/app/blog/<slug>/page.tsx` |
| Listing metadata | `src/lib/blog.ts` (auto-generated) | `src/lib/blog-internal.ts` (manual) |
| Opens | New tab (external URL) | `/blog/<slug>` on site |
| Content | None (link only) | Full React page |
| Add method | `npm run blog:add` | Create page + add metadata |
| SEO benefit | Links away | Full page indexed by search engines |
