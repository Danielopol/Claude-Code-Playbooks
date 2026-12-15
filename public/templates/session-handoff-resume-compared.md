# Session Handoff: Park Work Cleanly, Pick It Up Cold

Built from the shared ideas of the handoff-and-resume skills compared on claudecodehq.com. Credit: turvodnik, whiteteebhf, sduhantao-maker, kansokusha2026, yezzzp, haiggoh, buildomator, nnemirovsky, sgamma, hxt9805 (MIT) and AgentTooling (0BSD).

Add this to your project's `CLAUDE.md`. Say "/park" (or "hand off") before you stop, and "/resume" (or "pick up where we left off") in the next session, whether that's tomorrow, after `/clear`, or in a different agent.

## When to write a handoff

- When I say "park", "hand off" or "I'm stopping".
- **Before you run out of room.** When the context is about 60% full or my usage limit is close, offer to write the handoff now. Don't wait until it's too late to write a good one.
- Before any risky step (big refactor, migration), so we can return to a known state.

## Park: write `HANDOFF.md`

Write it in the project root (overwrite the previous one; keep old ones in `.handoffs/` with a date if I ask):

```
# Handoff — <date, time>
Branch: <branch> @ <short commit>   Uncommitted changes: yes/no (list files)

## Goal
One or two sentences: what we're trying to achieve and why.

## Decided
- Decision, and the reason (so nobody reopens it)

## Done (verified)
- What was finished AND how it was checked (tests, build, manual check)

## In progress
- Exactly where it stopped: file, function, the step half-done

## Proposed, not decided
- Ideas raised but not agreed

## Next action
The single next step, specific enough to start without reading anything else.

## Watch out
- Traps, flaky tests, things that looked done but aren't
```

Rules: write facts, not narrative. Keep it under about 60 lines. Never put secrets in it.

## Resume: read, check, confirm, continue

1. Read `HANDOFF.md`.
2. **Check it against reality:** current branch and commit, `git status`, and whether "Done" items really are done (run the quick checks).
3. Report in three lines: **goal**, **where we are** (including any mismatch with the handoff), **next action**.
4. **Wait for my go-ahead** before changing anything, unless I said "resume and continue".
5. After continuing, update `HANDOFF.md` or delete it when the goal is finished.

## Handing off to another agent

The same file works for Codex, Cursor or another Claude. Write it for a reader with no memory of this session: name files with full paths, and include commands to run the tests.

## Optional add-ons

- **Task folder** (from yezzzp/agent-relay-protocol): one file per task in `docs/ai/tasks/`, with an owner field, so several agents can pass work back and forth.
- **Goal ledger** (from AgentTooling/goal-ledger): tag each commit with a goal ID, so a resume can rebuild progress from git history alone.
- **PreCompact hook** (several of the skills): a hook that reminds Claude to refresh `HANDOFF.md` just before compaction. Add it yourself in `.claude/settings.json` if you want it.
