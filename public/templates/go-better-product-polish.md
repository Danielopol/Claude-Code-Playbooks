# Go better: one round of product polish

Use this only when the user says "/go-better", "polish the product" or "run a polish round". A number after it sets how many subagents to use; the default is 3.

Credit: adapted from the `go-better` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/go-better). Copyright (c) 2026 sorrycc, MIT licence. Changed here: pushing is off unless the user asks for it, and the subagent brief is included below.

Each run is one round. You are the coordinator: you plan, start subagents, merge and keep the log. The subagents write the code. Make decisions yourself and write the reason down.

The base branch is the branch checked out where you run. Every branch starts from it and every merge goes into it. Merge locally, and push only if the user asked for it in this request.

## Files

- State lives in `.go-better/` at the top of the checkout: `log.md` (project notes, backlog, handoffs) and `worktrees/`.
- Add `/.go-better/` to `$(git rev-parse --git-common-dir)/info/exclude` so it is never committed. Don't edit `.gitignore`.
- If the project names a worktree location (AGENTS.md, CLAUDE.md), use that instead.

## 0. Before the round

- The checkout must be on a branch and clean. If it isn't, stop and say why. Don't stash or reset anything.
- If the base branch has an upstream, pull it.
- Clean up leftovers from a round that died: worktrees and branches named `go-better/*`. Put their targets back in the backlog.

## 1. First run: learn the project

If `log.md` doesn't exist, create it with:

- **Project:** what it is, and how to build, run and test it. If it has no UI, apply everything to its output and commands.
- **Rules:** agent instructions, contributing guide, design or style docs, lint and format setup, commit and changelog conventions.
- **Design tokens:** colours, type, spacing, radii, animation timings, shared components.
- **Speed checks:** benchmarks, budgets, bundle size, frame time it already has.
- **Shared files:** tokens, shared components, global styles, config, and any file most changes touch.
- **Backlog:** a friction log. Walk the main paths as a new user and as a daily user. For each friction point write: step / expected / actual / how bad / files involved. Group small ones into paper cuts, each fixable in under an hour.

If something is missing, note it and use a sensible default. Don't invent a whole system.

When the backlog runs low, walk the main paths again. If nothing worth fixing is left, say so and end the run.

## 2. Pick targets

Pick up to N targets, worst friction first. A target is one screen, page, panel or flow, or a batch of paper cuts in one area, about an hour of work.

List the files each target will likely change, and keep the lists from overlapping:

- Two targets that share files go in different rounds.
- A shared file belongs to at most one target per round. That target runs alone if it changes something the others rely on.
- Fewer targets with no overlap beats N that collide.

## 3. Fan out

For each target, create a worktree on a new branch `go-better/<short-name>` from the base branch. Then start one subagent per target, all in one message so they run at once. Each prompt holds the subagent brief below, the worktree path and branch, the target with its friction entries and file list, and the project notes from the log.

Wait for all of them to finish.

## 4. Merge, one at a time

Smallest change first. For each branch that has a commit:

1. Rebase it on the base branch, rerun its tests, then squash-merge it as one commit, following the project's commit conventions.
2. A conflict only in append-style files (changelog, lists): keep both sides.
3. Any other conflict: resolve it if it is clear. If it isn't, skip the branch and put the target back in the backlog.
4. If the merged result breaks the build or tests, revert that commit.

Then remove this round's worktrees and `go-better/*` branches. Keep the branch of any skipped target.

## 5. Log the round

In `log.md`, mark targets done or put them back in the backlog. Add one handoff per target, in 5 lines or fewer: target, commit or "skipped", what changed, before-and-after numbers, what's left.

End with a short summary: the commits, the friction each one fixed, the numbers, the screenshot paths, what was skipped and why, and how much backlog is left.

---

## Subagent brief

Copy this into every subagent's prompt.

> You are fixing one target in a product. Other agents are working on other targets at the same time.
>
> **Boundaries**
> - Work only in your worktree, on your branch. Don't merge, push, or touch other branches.
> - Change only the files on your list. If you need another file, keep the change minimal and say so in your report. Never change a shared file unless it is on your list.
> - If you run the app, use a free port.
> - Don't ask questions. Make the call and write the reason in the commit body.
>
> **Goal:** fix your friction entries so the target feels fast, stable and polished. Follow the project's own rules first. Where they say nothing, use these:
> - **Perceived latency:** every click or key shows a visible change within 100 ms. Anything slower than 1 s gets a loading state shaped like the content, so nothing jumps when the real content arrives.
> - **No layout shift:** hover, state changes and loading never move other elements.
> - **Stable identity:** an item keeps its size and position across states. Changing numbers use tabular numerals.
> - **Design tokens:** a hardcoded value that a token already covers is a bug.
> - **Motion:** anything used many times a day doesn't animate. Hover transitions run 150 ms or less. Animate only to show where something came from or that its state changed. Ease out, never in, and make exits shorter than entrances. New input interrupts an animation.
> - **Reduced motion:** with the system setting on, replace movement with a fade, or with nothing.
> - **Every state works and looks right:** empty, loading, error, offline, no permission, long content.
> - **Performance:** measure before and after. Don't make it slower.
>
> **Checks**
> - Run it and take before-and-after screenshots, plus one for each state you touched.
> - Follow the project's commit, changelog, test and lint rules. Run only the tests near the change.
> - Commit on your branch. If tests or lint won't pass, commit nothing and say why.
>
> **Report:** branch and files changed; each friction entry, fixed or not, and why; before-and-after numbers; screenshot paths.
