# Prune dead code

Use this when the user says "/prune-dead", "delete the dead code" or "remove what we don't use".

Credit: adapted from the `prune-dead` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/prune-dead). Copyright (c) 2026 sorrycc, MIT licence.

Find and delete everything in this codebase that has no live path from a real entry point.

## What counts

- dead code and duplicate helpers
- unused dependencies
- flags that never change
- unused config, assets and strings

Aim for a big cut, at least 15% of the code.

## Method

Find what's dead with whole-program reachability analysis, the way a linker drops unused code. Start from the real entry points and mark what they reach. Whatever stays unmarked is a candidate.

Before deleting a candidate, look for paths a static search misses: names built at runtime, reflection, framework conventions, build scripts, scheduled jobs, templates and outside callers of a public API.

## Proof

Prove that behaviour didn't change. Record the test and output results before you start, and check that they still match after each deletion.

## Finish with

- a before/after table of lines, files, dependencies and build size
- a list of anything that looks dead but has to stay, with the reason for each

If you can't reach 15%, say why and give the number you actually reached.
