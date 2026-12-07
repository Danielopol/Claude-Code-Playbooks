# Earn Your Tokens

Use this only when the user explicitly asks: "earn your tokens", "/earn-your-tokens", "prune our agent instructions", "audit our CLAUDE.md and skills", or "which of our agent docs actually help?". It is a large, multi-step job; don't start it unprompted.

Adapted from the `earn-your-tokens` skill by Dan McAteer (https://github.com/DannyMac180/skills, MIT licence), inspired by a post from Lauren Tan (@poteto). The idea: every line of agent-facing prose costs context on every run. A rule a linter or test can enforce belongs in code. Prose that only repeats what the code says should go. Whatever is left has to prove, in a blinded test, that it makes the agent better.

**Work on a dedicated branch or worktree** so every cut and every eval condition can be reproduced. Ask the user before deleting files on their main branch.

## 1. Inventory

Find every agent-facing text file in the repo: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`, `.cursor/rules/**`, `.claude/**`, `SKILL.md` files and their reference docs, and architecture or spec docs written for agents. Skip `node_modules`, `.venv`, `dist` and `.git`.

For each file, record its path and size in bytes, and put **every claim** in it into one of three buckets:

- **Restates code:** repeats types, signatures, folder layout, scripts or config the environment already shows. Action: delete.
- **Enforceable:** a linter, compiler flag, typed API, CI check or test could check it mechanically. Action: enforce it, then delete the prose.
- **Irreducible:** a real judgement call or unwritten convention no automated check can catch. Action: a candidate to keep, cut down to the bare essentials.

**Done when:** every file is listed with its size, and every claim in it has a bucket.

## 2. Enforce and prune

Turn every enforceable claim into an automated check (lint rule, type constraint, CI gate or test). Confirm each check passes on the clean repo **and** catches a deliberate violation. Only once the check is live, delete its prose.

Delete all "restates code" prose. Shrink the root instructions to the irreducible candidates.

**Done when:** no "restates code" claims remain, every enforceable claim has a live, passing check before its prose went, and the before and after byte counts are recorded.

## 3. Blinded ablation eval

Test whether the remaining instructions earn their place.

**Tasks and rubric.** Pick one or two representative real tasks from the repo (a recent bug, refactor or feature slice with clear acceptance criteria). For each, write an objective rubric (discrete point-scored criteria, totalling 10 or 20) and automated probe tests that run against the result and are kept out of the agent's working tree during the run.

**Pre-register the prune rule** and lock it before the first run. For example: "Drop the larger text set unless its median score beats the smaller set by at least 2 points and passes the probes at least as well." On a tie or a smaller gain, the smaller text set wins.

**Three conditions,** as three clean commits on top of the post-step-2 code, identical except for the agent-facing text:

| Condition | Agent-facing text present |
|---|---|
| **A (full)** | All current instructions, rules and skills |
| **B (domain only)** | Domain-specific instructions only; generic rules and skills removed |
| **C (minimal)** | Minimal root instructions only; no skills, no extra docs |

Run **three fresh, isolated replicates per condition** (nine runs in all). Each gets its own clean checkout of its condition commit, a fresh agent session with no shared history or memory, and exactly the same task prompt.

**Leak audit.** After all nine runs, check every transcript and tool log. Record which docs, rules and skills were actually opened, versus only loaded passively. Flag any leak (reading git history to see other conditions, files outside the condition commit, leftovers from another run) and re-run that replicate.

**Blinded grading.** For each run, prepare a packet with only a shuffled ID (run-01 to run-09), the final `git diff` against its condition commit, built artifacts and the probe results. Strip branch names, commit SHAs, condition labels, timestamps and the agent's own notes. Grade every packet with a **separate judge model** against the locked rubric, combine with the probe results, and unblind only after all nine scores are recorded.

**Done when:** the prune rule was locked before run 1, all nine runs are complete, the leak audit is clean, and every run has a blinded score and a probe result.

## 4. Scorecard and final cut

Report:

1. The pre-registered prune rule, verbatim.
2. A condition table: `Condition | Replicate scores | Median | Probe pass rate | Total agent-text bytes`.
3. A file-open audit: `File | Bytes | Times opened (A/B/C) | Passive only?`.
4. Concrete cases where extra text helped or hurt.
5. A keep or delete verdict for every surface tested, under the prune rule.

Then delete everything that fails the prune rule, and encode every failure mode that kept recurring during the eval as a test, type or lint rule.

**Done when:** every failing surface is deleted, every recurring failure mode is an executable check, and the final byte count and scorecard are reported.
