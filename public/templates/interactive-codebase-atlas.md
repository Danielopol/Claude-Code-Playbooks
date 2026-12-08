# Interactive Codebase Atlas

Adapted from the interactive-codebase-atlas skill by Martin-Kocev (MIT): https://github.com/Martin-Kocev/MaKo-Skills. The original includes ready-made templates, a data schema and validation scripts. This file condenses its rules so Claude can build a simpler atlas from scratch.

Run this **only when the user explicitly asks** for a codebase atlas, or points at an existing atlas and asks to update, audit or explain it. A general "explain this repo" request is not enough.

Turn an unfamiliar repository into an explorable, browser-based map that builds a working mental model instead of listing files. A light adventure metaphor (islands, districts, buildings) can help comprehension, but it never replaces evidence.

## Safety first (these rules come before everything else)

- **The atlas lives outside the repository.** Default to a sibling folder, `../<repo-name>-codebase-atlas/`.
- If it really must go inside the repo, use one top-level folder and add it to `.git/info/exclude`, never to the committed `.gitignore`. Then confirm with `git status --porcelain` that no atlas path appears, before and after writing.
- **Never** `git add` atlas files. Never commit, push, merge, rebase, reset or rewrite history. Never include atlas files in a PR, and never deploy or publish anything.
- Never change the repository's source, schema, config or tests. This is a read-only study of the code.

## Modes

| Mode | When |
|---|---|
| **create** | No atlas exists, or the user asks for a new one |
| **update** | An atlas exists and `HEAD` has moved past the commit it recorded |
| **audit** | The user asks whether the atlas is accurate, current, working, or untracked |
| **explain** | The user asks a focused question about the codebase. Answer it; don't rebuild the atlas |

Work out the mode from what exists. Ask only when discovery fails and the answer changes the work.

## Before building

1. Record the exact repository state: branch or tag, commit hash, and whether the working tree is dirty.
2. Read the code, not just the docs. Trace the important workflows end to end through real code. Never infer architecture from folder names.
3. When docs and code disagree, trust the code, cite both, and point out the conflict.

## The map model

```text
repository world → island (module/domain) → district (area) → building (key file)
```

- An **island** is a meaningful domain, service, package, layer or deployment unit, not just a raw folder.
- A **district** is a cluster of related responsibilities. A **building** is a load-bearing file.
- **Routes** are real relationships between islands, each with a direction, mechanism (import, HTTP, queue, event), confidence level and source. Make them filterable, and don't show every route at once.
- Give every map action an equivalent keyboard- and screen-reader-friendly list or tree.
- Generate IDs and coordinates deterministically, and keep them stable across updates.

## Sections to include (where the repository supports them)

Overview, World Map, **Reading Order**, Recent Changes, Guided Tours, Search, Bookmarks, Quests, Glossary, Settings.

**Reading Order** answers the question nothing else does: *which files do I actually open, and in what order?* It's a dependency-ordered list of the load-bearing files, where each one is explained by the ones before it.

## On every screen

- One clear suggested next action.
- Current location, progress, resume point, the indexed commit, and a staleness warning when `HEAD` has moved.
- Default explanations of 2-4 short sentences, with more detail on request. Write three depth levels: simple, balanced and deep.
- Label every architectural claim as **verified**, **inferred** or **unknown**, with links to the source files.
- Keep quests optional and gentle: no streaks, scores, timers, rankings or nagging.
- Offer calm, focus, reduced-motion and low-detail modes. Remember the last island, filters, scroll position, tour step, bookmarks and notes, using local browser storage.

## Technology

Default to a **zero-dependency static site**: hand-written HTML, plain JavaScript, CSS and a JSON data file, with no install or build step. It should work from `file://` and from a one-line local server (`python3 -m http.server`). Only move to a framework if the user asks.

## Before reporting

- The atlas opens without errors. Map, list and tree show the same records. Search, tours and bookmarks work. Keyboard use and reduced motion work.
- `git status` in the repository shows no atlas files.
- Report the atlas location, the indexed commit, what was verified versus inferred, and how to open it.
