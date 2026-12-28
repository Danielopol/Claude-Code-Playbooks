# Frontend Rails: working guide

Use this when the user asks to build a new page or to audit or polish an existing one, and wants it checked in a real browser.

This project uses the `frontend-rails` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/frontend-rails). Copyright (c) 2026 sorrycc, MIT licence. It bundles eight ready-made themes, a set of CSS components, and a browser "gate" that opens the page, uses it, and reports what's wrong.

This file is a working guide, not the skill itself. If the skill isn't installed, tell the user and offer the commands below.

## Install

```bash
git clone --depth 1 https://github.com/sorrycc/skills /tmp/sorrycc-skills
mkdir -p ~/.claude/skills
cp -r /tmp/sorrycc-skills/skills/frontend-rails ~/.claude/skills/
cd ~/.claude/skills/frontend-rails/gate && npm install
```

The gate needs Node.js and a browser. If Playwright has no browser yet, run `npx playwright install chromium` in the `gate` folder; otherwise the gate tries an installed Chrome. Copy the whole folder, not just `SKILL.md`. Use `.claude/skills/` inside the project to install it for one project only.

`SKILL_DIR` below means the installed `frontend-rails` folder.

## Order of importance

The page solves the problem, then it is easy to use, then it looks good. Polish never covers a broken interaction.

## Building a new page

1. **Read `DESIGN.md`** if the project has one. Don't bring back anything it lists as rejected.
2. **Pick the page type:** `landing`, `app` or `report`. Read `archetypes/<type>.md`. Write down the one main task a first-time user comes to do.
3. **Pick a theme** from the table below, or the one `DESIGN.md` names. Copy `themes/<name>/tokens.css` and `components/primitives.css` into the project.
4. **Build.** Use `var(--...)` for every colour, font, size, spacing, radius and duration. Use the classes in `components/usage.md` before writing new CSS. Read `copy.md` before writing text, and write real copy.
5. **Add motion only if the page needs it**, after it works without it. Read `motion/motion.md` first.
6. **Run the gate:**

   ```bash
   node SKILL_DIR/gate/run.mjs page.html --type landing
   ```

   Fix every error, and warnings when it's easy. Stop after 3 rounds.
7. **Review the screenshots** in `.gate/` with a fresh subagent that sees only the brief and the images, using `gate/vision-questions.md`.
8. **Walk the main task** with another fresh subagent, following `gate/walkthrough.md`. Fix every place it hesitated. Skip this for reports.
9. **If two fixes didn't settle something**, build three variants that each differ in one clear way and compare them side by side with `gate/compare.mjs`. Let the user pick.
10. **Update `DESIGN.md`:** the theme, changed tokens, the main task, the verbs the product uses, and everything the user rejected.

## Themes

| Theme | Feel | Good for |
|---|---|---|
| `editorial-ink` | magazine, serif headlines, ink-red accent | essays, reports, publications |
| `warm-craft` | paper and terracotta, friendly serif | cafés, shops, small businesses |
| `cold-tool` | crisp grey and blue, one sans family | developer tools, SaaS, settings |
| `dense-ledger` | quiet neutral with teal, small type | tables, finance, admin, dashboards |
| `mono-print` | black and white with a red spot, square corners | portfolios, agencies, events |
| `soft-consumer` | warm off-white, coral, round corners | consumer apps, onboarding, booking |
| `tech-docs` | white page, petrol blue, readable sans | documentation, changelogs |
| `bold-brand` | heavy display type, orange on cream or black | launches, campaigns |

## Polishing an existing page

Don't rebuild it and don't move it onto a theme. Read `polish.md`, start the app, then:

```bash
node SKILL_DIR/gate/run.mjs http://localhost:3000/projects --type app --audit
```

Fix in this order:

1. Broken or blocked interactions
2. Motion that should go
3. Missing states (loading, empty, error) and fragile layout
4. Copy
5. Visual consistency

If the user asked for an audit only, report and don't change anything.

## Final message

List what changed in a table: Before, After, Why. Say what you chose not to change.
