# Resumable Workflows: Persisted State, Gates and Safe Restarts

Built from the shared ideas of the workflow-resume commands compared on claudecodehq.com. Credit: ruvnet (Apache-2.0), Mr-Nothing-L, dioptx, ealt, shobman, fwornle, fporcari, jsboigeEpita, tuana-vn (MIT) and ymeiri (Apache-2.0).

Add this to your project's `CLAUDE.md` for long, multi-step work (a migration, a feature with phases, a benchmark run) that will span several sessions. The idea: the workflow's state lives in a file, not in the chat, so any session can resume it safely.

## The state file: `.workflow/state.md`

Create it when a multi-step task starts:

```
# Workflow: <name>
Started: <date>   Branch: <branch>   Base commit: <sha>

## Phases
1. [x] Plan — approved by me on <date>
2. [x] Implement part A — commit <sha>
3. [ ] Implement part B — IN PROGRESS (step 2 of 4: <what>)
4. [ ] Review gate — needs my approval
5. [ ] Release

## Gates
- Phase 4 requires: all tests pass + my explicit "approved"

## Side effects done (never repeat these)
- Created database table `x` (phase 2)
- Sent nothing / published nothing

## Log
- <date time> phase 3 step 1 done (commit <sha>)
```

Update it after every step, **before** moving on.

## `/resume`: the recovery procedure

1. **Find the state.** Read `.workflow/state.md`. If there are several workflows, list them and ask which one.
2. **Check it against reality.** Compare branch, base commit and the log's commits with `git log`. Check `git status` for uncommitted work. Report any mismatch before doing anything.
3. **Never repeat a side effect.** Before rerunning a step, check the "Side effects done" list. Migrations, sent messages, published releases and paid API runs must not run twice. If unsure whether a step finished, check its effect directly (does the table exist? is the commit there?).
4. **Never skip a gate.** If the next phase needs my approval, stop and ask, even if I said "keep going" in an earlier session.
5. **Report, then continue.** Three lines: which phase, what's verified, the next step. Then continue to the next gate, or only as far as I said.

## Rules

- **The state file is the source of truth, not the chat.** If they disagree, trust git first, then the state file, then memory.
- **Make steps safe to rerun** where you can: check-then-act, "create if missing", and runs keyed by an ID.
- **"How far may it go?"** When I say "resume", ask, or take my words literally: "carry on with X" means to the next gate, and "take it all the way" means through every gate I have already approved.
- **Clean up.** When the workflow finishes, move the state file to `.workflow/done/` with the date.

## Optional add-ons

- **Detached long runs** (from fwornle's benchmark command): start long jobs in the background with a run ID, so `/resume` can check `status` instead of starting again.
- **Workspaces per task** (from ealt/garth): one git worktree per workflow, so resuming one never touches another.
- **Team respawn** (from Mr-Nothing-L/awesome-agent-team): to resume a multi-agent team, keep the plan file and start fresh agents from it, rather than trying to revive the old ones.
