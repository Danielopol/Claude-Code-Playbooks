# /jury: Score a Website Like an Awards Jury

Use this when someone asks you to review, critique, score, rate or roast a website, portfolio or landing page, asks whether it is good enough for an award like Awwwards Site of the Day, or wants design QA of a live URL or a local build. Not for building or redesigning a site.

Source: https://github.com/juliobsz/skills (the `jury` skill by Julio, MIT licence). This template is a working guide. **The screenshot and audit scripts, the rubric and the calibration notes live in that repository, so install the skill first.** Where this guide and the installed `SKILL.md` disagree, the installed `SKILL.md` wins.

**Not affiliated with Awwwards.** The criteria and weights are Awwwards' public ones (awwwards.com/about-evaluation); every score is an estimate. Say so on every score card.

## Setup (once)

Requirements: Node.js 20+ for the scripts (22.20+ for the skills CLI), Playwright, and axe-core for the accessibility pass. A model that can read images.

```bash
npx skills add juliobsz/skills -g --skill jury
```

or, inside Claude Code:

```
/plugin install jury --marketplace juliobsz/skills
```

Use one install method, not both, or the skill shows up twice. Start a new session afterwards.

**Don't add dependencies to the project you are reviewing.** If it has no Playwright, install once into a cache folder and run the scripts from there:

```bash
mkdir -p ~/.cache/jury && cd ~/.cache/jury && npm init -y > /dev/null && npm i -D playwright axe-core
npx playwright install chromium   # only if the scripts report no Chromium
```

## Why the critic is blind

Anyone who knows what a site is meant to do scores the intent instead of the screen. So the critic gets only screenshots and measurements: no source code, no design notes, no README, no pitch from the owner. If the user explains the idea, hold it until the score is in, then compare.

## Workflow

### 1. Pick the target
- **A URL:** score what is deployed.
- **A local project:** build it and serve the production output. Never score a dev server (unminified JS and dev overlays wreck the performance numbers). Next.js: `npm run build`, then `npx next start -p 4400`. Static output: `node <skill>/scripts/serve.mjs <dist|out> --port 4400`.
- **A dev URL only:** score it, and say the performance numbers are pessimistic.
- **Behind a login:** can't be scored. Ask for a public URL or a local build.
- **"Mine vs theirs":** run steps 2 to 4 for each URL, each with its own fresh critic.

Evidence goes in `.jury/<host>/` in the current folder.

### 2. Gather evidence

```bash
node <skill>/scripts/shoot.mjs <url> --crawl --nav --out <abs>/.jury/<host>/shots
node <skill>/scripts/audit.mjs <url> > <abs>/.jury/<host>/audit.txt
```

- `shoot.mjs --crawl` takes one page of every type plus the 404: desktop at 1440, a phone at 390 throttled to a mid-range device, reduced motion, keyboard focus, rest/hover pairs, idle motion and page transitions. Allow a minute or two per page.
- `audit.mjs` checks SEO, metadata, accessibility, weight, placeholder copy and AI-copy tells. Exit code 1 means it found a FAIL, not that it broke.
- **Check the evidence is real** before scoring: open the hero screenshot and `summary.json`. A bot challenge, login wall, error page or blank frame means there is nothing to score. A cookie banner is not a reason to stop.
- Crawls stay light (40 pages for the audit, 8 page types for screenshots). Don't raise those limits on a site the user doesn't own.

### 3. Score
- Give a **fresh subagent** the critic brief from `references/quality-bar.md` with its three paths filled in (the rubric, the shots folder, the audit file). Give it nothing else, and never `references/calibration.md`.
- Without subagents, score it yourself under the same brief, strictly from the evidence, and mark the card as a self-score.
- If you built or edited this site in this conversation, a self-score isn't blind. Use a subagent, or say the score is not independent.

### 4. Write the score card

Write `.jury/<host>/scorecard.md` and show the same card in chat:
- Estimate line, "not affiliated with Awwwards", independent critic or self-score, number of pages, date
- The idea as the critic read it, in one sentence
- **Critic overall** = 0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content
- **Jury estimate** = critic overall plus the offset in `calibration.md` (about +1.1 when written, measured on two Sites of the Day). Write it as "about 7.3", never two decimals
- **Band, from the estimate:** below Honorable Mention (under 6.5), Honorable Mention range (6.5 to 7.1), Site of the Day range (7.2 and up)
- A table for Design, Usability, Creativity and Content, and one for the six developer areas (Semantics/SEO, Animations/Transitions, Accessibility, WPO, Responsive, Markup/Meta-data), every score with its evidence file or report field. No jury estimate for the developer areas
- **Fixes, most score first**, each naming the screenshot or field, what is wrong and what to change
- **Measured:** mobile LCP and CLS, loader time, FPS, serious axe violations, overflow, hover findings, audit FAIL and WARN counts
- **Not scored:** anything stills can't show (how motion feels, sound)

Then in chat: whether the critic's reading matches what the user said the site means, the two fixes that would move the score most, and an offer to fix the list if the project is here.

### Re-scoring after fixes
Gather the evidence again and use a **new** critic that never sees the earlier card. Rename the old card to `scorecard-<n>.md` first, then show the change per category.

## Rules

- No evidence, no points. Every score cites a screenshot file or a report field. Start each category at 6 and make the evidence earn every point above it.
- Don't argue a score up. Dispute one only by pointing at a screenshot the critic misread.
- Judge the site on screen. Don't propose a new concept; fix what's there.
- Specific, not cruel: "m-03: the title wraps to five lines at 390 px; drop it to 14vw", never "the typography needs work". Someone made this.
