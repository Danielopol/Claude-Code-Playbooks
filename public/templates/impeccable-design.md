# Impeccable: Review and Improve a Design, One Command at a Time

Use this when someone asks you to design, redesign, review, polish or animate a website, landing page, dashboard, component or app screen, or says an interface looks generic.

Credit: Impeccable 4.13.22 by Paul Bakaus (Apache 2.0 licence), https://github.com/pbakaus/impeccable. This template is a working guide. **The commands, design references and checker ship with the skill, so install the skill first.** Where this guide and the installed `SKILL.md` disagree, the installed `SKILL.md` wins.

## Before you install it for someone

Tell the user these four things and wait for a yes:

- **It downloads a program.** The first use can download a ready-made engine from the project's GitHub releases into `~/.impeccable/bin/`.
- **It can add hooks.** They run when a session starts, after you edit a file and when you finish. They run even if the user denies your own commands.
- **It can go online.** It checks for updates daily, and it can fetch design ideas from impeccable.style for new designs. It asks once about sharing anonymous usage data. Never answer that question for the user.
- **A security scan rated it "do not install".** The findings looked like false alarms when read, but the scan was partial and the engine itself wasn't inspected.

## Setup (once)

From the project folder, in a terminal:

```bash
npx impeccable install
```

To install it without the hooks:

```bash
npx impeccable install --no-hooks
```

Restart Claude Code. Then run `/impeccable init` once per project. It asks who the product is for and what it has to do, and saves the answers in `PRODUCT.md`. If the project already has a look worth keeping, run `/impeccable document` to record it in `DESIGN.md`.

## Pick the right command

Use one command on one target, such as a section or a component. Small targets give better results than a whole site.

| The user says | Use |
|---|---|
| "What's wrong with this page?" | `critique` for design, `audit` for accessibility, speed and screen sizes |
| "It looks boring" | `bolder`, or `colorize` if it only lacks colour |
| "It's too much" | `quieter` to calm it, `distill` to remove things |
| "The text looks off" | `typeset` for fonts and sizes, `clarify` for the words |
| "The spacing feels wrong" | `layout` |
| "It breaks on phones" | `adapt` |
| "What if the name is very long, or the network fails?" | `harden` |
| "It's slow" | `optimize` |
| "New users get lost" | `onboard` |
| "Add some movement" | `animate`, `delight` for small touches, `overdrive` for something showy |
| "Let me choose from a few versions" | `live` to pick on the page, `generate` to name the element |
| "Plan it before you code" | `shape` |
| "Collect our repeated styles" | `extract` |
| "Get it ready to ship" | `polish` |

Example: `/impeccable critique the pricing cards`

If two commands fit, ask which one the user means.

## A good order for an existing page

1. `critique` the page. Show the user the ranked findings and agree on what to fix.
2. Fix the most serious findings first, one section at a time.
3. `audit` the result, and fix anything rated P0 or P1.
4. `polish` once, at the end.
5. Look at the page at desktop and phone widths before you call it done.

Run `critique` and `audit` as reviews. They report problems and don't change the page.

## Check without installing the skill

The checker also works alone, without an AI model or API key. The first run downloads the tool through npm:

```bash
npx impeccable detect src/
npx impeccable detect http://localhost:5173
```

Scan the running page as well as the files. Contrast and tiny text can only be judged on a rendered page. If a rule flags something the brand needs, tell the user and record the reason. Don't silence it quietly.

## Ground rules

- **The brief wins.** Keep the fonts, colours and style the user asked for, even if the checker dislikes them.
- **Refining keeps the look. Redesigning replaces it.** Ask which one the user wants if it isn't clear.
- **Don't change facts.** Ask before rewriting factual copy or adding claims.
- **Use live mode on a local copy only.** Never add it to a published site or loosen the site's security settings to make it work.
- **Check unfamiliar projects first.** Live mode can run the project's `impeccable:manual-edit-validate` script from `package.json`. Read that script before you start.
- **Never publish or deploy** without the user's go-ahead.

## Report at the end

1. What you changed, and which findings it fixes.
2. What you checked: widths, keyboard use and the checker result.
3. What you left alone and why.
4. What needs the user: images, facts or a design choice.
