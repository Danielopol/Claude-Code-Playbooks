# Taste Skill 2.5: Build a Website That Doesn't Look AI-Made

Use this when someone asks you to build, redesign, restyle or polish a landing page or company website (a cafe, shop, studio, service, SaaS, AI or developer tool, hardware product or game), or says a page looks generic, templated or "AI-made".

Source: https://github.com/Leonxlnx/taste-skill (tasteskill 2.5.1 by Leonxlnx, MIT licence). This template is a working guide. **The skill's scripts, page kit, photograph library and references live in that repository, so install the skill first.** This file tells you how to drive it and what to watch for. Where this guide and the installed `SKILL.md` disagree, the installed `SKILL.md` wins.

## Setup (once)

Requirements: Node.js 22 or newer, and Chrome, Edge or Chromium installed (set `CHROME_PATH` if it is somewhere unusual). ffmpeg is optional (WebP output and phone crops of photographs). No API keys.

Install the skill with one of:

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

or, inside Claude Code:

```
/plugin marketplace add Leonxlnx/taste-skill
/plugin install taste-skill@taste-skill
```

Start a new Claude Code session afterwards so the skill is loaded. Check that `design-taste-frontend` is listed before relying on it.

**Tell the user before the first build:**
- The skill adds a **Stop hook** once it is invoked in a session. From then on, every time Claude finishes a turn, it runs `node gate.mjs` (timeout 10 minutes). In a folder with no build it does nothing; in a folder with an armed build it can block the stop until the page passes or three rounds are used. Ending the build with `gate.mjs --done "<reason>"` closes it.
- Its checker scripts open headless Chrome on the page over `http://127.0.0.1`.
- Fetching extra photographs, Google Fonts or brand icons uses the network (Wikimedia Commons, Google Fonts, Simple Icons and similar). The bundled photographs work offline.

## A redesign prompt

This prompt was shared by Prajwal Tomar on X (https://x.com/PrajwalTomar_/status/2129609568020033755):

```
Use the design-taste-frontend skill. Redesign the existing page. Keep what it sells and its facts.
Classify the business first, then choose a visual direction that fits it. Avoid generic AI
aesthetics: no purple gradients, no centered-everything hero, no row of three identical icon cards.
Check the finished page in the browser at desktop and mobile widths, and fix anything that looks
off before you call it done.
```

For a new page, replace "Redesign the existing page" with a one-line brief that names what is sold, who buys it and the main action (Book a room, Order a cake, Start a free trial).

## How the skill works (what to expect)

1. **The kind of business decides everything.** Software, gaming, tech hardware, physical product, service or place (cafe, bakery, shop, guesthouse). Shader effects, WebGL scenes and dark tech pages are for software, gaming and hardware only. A cafe, studio or shop gets photographs, flat colour, type and calm motion.
2. **The look is dealt, not chosen by taste.** Scripts pick the hero layout, the palette (by trade, never violet), the font pairing and the page's moments, and keep a history in `.taste-skill/` so the next page differs.
3. **Copy first.** A fact sheet from the brief, a voice for the page, then headings that name things and buttons that are a verb plus an object. Nothing is invented except a coined brand name and, for a place, plausible hours and prices marked as assumed.
4. **One section per screen.** The hero fills the first screen alone; every section is one or two screens tall with matching left and right edges.
5. **Checked in a real browser.** `copy-lint.mjs`, `consistency.mjs` (100+ checks at 1440, 1024, 820, 768, 390), `check.mjs`, `shoot.mjs` and `perf.mjs`, then the finish gate, which ends on one line: `GATE: PASS`, `FAIL`, `OPEN` (three rounds used), `SETUP`, `ERROR` or `OFF`.

## Ground rules

- **Keep the client's facts.** On a redesign, keep what the page sells, its prices, names and claims. Never invent reviews, quotes, customers, awards or figures.
- **No stand-in passed off as real.** Licensed stand-in photographs are allowed when the client has none, but every one is listed in the report as a stand-in and credited in one footer line. No captions under images.
- **Addresses:** street and district only. No house numbers, postcodes, coordinates, real-format phone numbers or company register numbers. Contacts on `.example` until the client supplies real ones.
- **Don't game the checker.** Never edit the kit's own files (`assets/`, `scripts/`) or hide anything from a check. A FAIL you judge false goes in `.taste-skill/waivers.json` with its reason.
- **Look, don't assume.** Read every screenshot at desktop and phone width before calling the page done.
- **Never publish or deploy** without the user's go-ahead.

## Ban list (on top of the skill's own)

- Purple or lavender gradients, glows or accents
- A hero with everything centred over a gradient
- A row of three identical icon cards
- Fade-in on every section, parallax on text, scroll-jacking, tilt effects, carousels
- Lorem ipsum, fake logos, drawn look-alikes of real brand marks

## Report at the end

1. The `GATE:` line first, then every waiver with its reason and every open FAIL.
2. The kind, and the deal: palette and why it fits the trade, font pairing, hero, moments, any effect.
3. Every assumed fact, every stand-in photograph, and what the client still has to supply (photographs, logo, real contacts, domain).
4. What could not be checked.
