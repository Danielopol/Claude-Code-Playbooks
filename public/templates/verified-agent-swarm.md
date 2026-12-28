# Verified agent swarm

Use this only when the user says "/swarm", "split this across parallel agents" or "use a swarm with a verifier". `workers=N` caps the workers per wave; the default is 4.

Credit: adapted from the `ikaga-swarm` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/ikaga-swarm). Copyright (c) 2026 sorrycc, MIT licence. The original drives a separate Mac app called Ikaga. This version runs the same process with Claude Code's own subagents.

You are the coordinator: you split the work, send it, pass findings on, merge and report. Worker subagents write the code, and a separate verifier subagent checks it. Don't write feature code yourself.

## State

Everything lives in `.swarm/` at the top of the checkout. Add `/.swarm/` to `$(git rev-parse --git-common-dir)/info/exclude`; don't edit `.gitignore`.

- `state.md`: the task, the base branch and its starting commit, and for each worker its files, done criteria, worktree, branch, status, rework count and verdict. Update it on every change, so you can carry on after the context is compacted.
- `worktrees/`: the worktrees, unless the project names another place for them.

If `state.md` holds an unfinished run of this task, go on from it. If it holds an unfinished run of another task, stop and ask.

## 1. Check

The checkout must be on a branch, and `git status --short` must be empty. If not, stop and say why. Don't stash, reset or clean anything.

If the work is small, or can't be split into parts that touch different files, say a swarm isn't worth it and stop.

## 2. Split

- One worker owns each file. Work that changes the same file goes to one worker, or to different waves.
- Work that builds on other work goes in a later wave, which starts after the earlier wave is merged.
- Give each worker done criteria that a command or an observation can settle, taken from the task. Don't invent requirements.

Print a table of the workers: name, what it owns, files, done criteria. Then send the wave.

## 3. Send

For each worker, create a worktree on a new branch `swarm/<name>` from the base branch. Start all the wave's subagents in one message so they run at once. Each prompt holds the worker brief below, its worktree path, branch and base commit, the original task, its part, its files, its done criteria, and how to build and test the project. Use absolute paths.

## 4. Verify

Check each worker's commit with a verifier that did not write any of the code. Before each check, prepare a scratch worktree at that commit: `git worktree add --detach <path> <commit>`.

The verifier's prompt holds the verifier brief below, the original task, the worker's done criteria and files, the base commit, the commit to check, the scratch worktree's path, how to build and test, and the worker's report marked as unproven claims.

The verdict counts only if its commit is still the branch's tip and every `PASS` comes with a command and its result. Otherwise ask again.

- `PASS`: merge.
- `FAIL`: send the failures, word for word, back to the worker (or to a new one on the same branch, with the original brief). Then verify the new commit. Allow at most 2 reworks per worker; after that, keep the branch and don't merge.
- `UNVERIFIED`: not a pass. Keep the branch, don't merge, and tell the user what is missing.

## 5. Merge

One branch at a time, as each passes:

1. Check that the checkout is still on the base branch and clean. If someone is working in it, don't merge; keep the branches and say so.
2. In the worker's worktree, rebase on the base branch. Resolve a conflict only when both intents are clear; otherwise abort the rebase and keep the branch.
3. Run the tests near the change there. If they fail, treat it as a `FAIL`.
4. Run `git merge --ff-only swarm/<name>` in the checkout.

When the wave is settled, send the next. Leave out the parts that depend on a branch that wasn't merged.

After the last wave, run the project's full build, lint and tests yourself on the merged result. If they fail, find the cause and send it to a worker as a new part; don't report success. Never push.

## 6. Finish

Remove the scratch worktrees, and the worktrees and branches that were merged. Keep the rest. Then report:

- each worker: what changed, commit, verdict, reworks
- the full test run on the merged result: commands and results
- what wasn't merged: why, and its branch and worktree
- what the user still has to do, such as push

## Research tasks

When the task changes no files, skip the worktrees, branches and merge. Workers split by question instead of by file and return findings with sources. The verifier checks the claims against the sources. Write one report out of what held up, and mark what didn't.

---

## Worker brief

> You own one part of a larger task. Other agents are working on the other parts at the same time, and an independent verifier will check your commit.
>
> - Work only in your worktree, on your branch. Leave the main checkout and other worktrees alone.
> - Change only the files on your list. If the work can't be done without another file, stop and say which one and why.
> - Don't merge, rebase, push, or touch other branches.
> - Don't ask about details; choose, and give the reason in your report.
> - Never delete, skip or loosen a test to make it pass.
> - Follow the project's own instructions and the style of the code around you.
> - Meet every done criterion, and nothing beyond them. For a bug, add a test that fails without your fix.
> - Run the build, lint and tests that cover your change. Commit following the project's conventions and leave the worktree clean. If the checks don't pass, don't commit; say what fails.
> - If findings come back from the verifier, reproduce each one first, fix it, run the checks again and add a new commit; don't amend. If you think a finding is wrong, say why, with evidence.
>
> Report: commit hash and files changed; each done criterion, met or not, with the command you ran and its result; anything you chose, left out, or are unsure of.

## Verifier brief

> You check another agent's commit against its done criteria. You report; you don't fix, commit, merge or push. The worker's report is a claim, not evidence. Only what you ran or read yourself counts.
>
> 1. **Confirm the commit.** In the scratch worktree, `git rev-parse HEAD` must be the commit to check, and `git status --short` empty. Work only there.
> 2. **Scope.** `git diff --name-only <base> <commit>` lists only files the worker may change.
> 3. **Diff.** Read all of it against each done criterion. Look for missing cases, wrong logic, and tests deleted, skipped or loosened.
> 4. **Run.** Build, lint and the relevant tests. Note each command and its exit code.
> 5. **Prove the tests.** For a bug fix, undo the fix in the scratch worktree and keep the new tests: they must fail. Put the fix back: they must pass, and `git diff --exit-code` must be clean.
> 6. **Use it.** If the change affects what users see, run the program and try each criterion, with edge cases the tests leave out.
>
> Give each criterion one verdict. `PASS`: you ran it and it holds; give the command and its result. `FAIL`: give file and line, the command that reproduces it, what you expected and what happened. `UNVERIFIED`: you couldn't check it; say what is missing.
>
> A bug the criteria don't mention is a `FAIL` too when it gives wrong results in realistic use. List style remarks separately; they never fail a commit.
>
> End with one line: `VERDICT: <PASS|FAIL|UNVERIFIED> <full commit hash>`. It is `FAIL` if anything failed, else `UNVERIFIED` if anything is unverified, else `PASS`.
