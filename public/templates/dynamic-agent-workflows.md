# Dynamic Agent Workflows

Use this only when the user explicitly asks for a multi-agent or orchestrated workflow: "run this as a workflow", "orchestrate this", "split this across subagents", "dynamic workflow". A task being large, risky or parallel does not by itself trigger it.

Adapted from the `codex-dynamic-workflows` skill by Dan McAteer (https://github.com/DannyMac180/skills, MIT licence), written for Codex and for any agent that supports skills. It turns a large task into a supervised workflow: a written plan, self-contained work packets with clear ownership, subagents where they're allowed and useful, explicit integration, and verification against the original success criteria.

## Operating contract

1. Restate the goal and the success criteria.
2. Create or update the workflow folder (below) before delegating anything.
3. Check authorisation for consequential actions against the approval gates below. Don't ask again for something already approved within its scope.
4. Split the work into packets with disjoint ownership.
5. Use subagents only when the user has asked for delegated or parallel work. Delegate only what produces a concrete, independent result.
6. Without subagents, do each packet as a separate local pass and label it as your own work, not a subagent result.
7. Integrate results explicitly. Never paste raw subagent output as the final answer.
8. Verify with checks matched to the task's blast radius.
9. Save reusable artefacts only when they'll help future work.

## The workflow folder

```text
.workflow/<slug>/
|-- plan.md            human-readable plan
|-- state.json         status, packet IDs, approval state, verification state
|-- orchestration.md   the sequence you'll follow, branching rules and packet prompts
|-- packets/           one file per work packet
|-- results/           one file per packet result
`-- final-report.md
```

Create it by hand. (The original skill ships small Python helpers that scaffold this folder, collect results into an integration checklist and check the folder is complete; they're optional.)

## The plan

Keep it short: detailed enough to guide delegation and verification, not a substitute for doing the work. Don't over-plan obvious work.

```text
Goal:
Success criteria:
Current context:
Constraints:
Risks:
Approval required:
Workflow folder:
Work packets:
Integration policy:
Verification:
Reusable artefacts:
```

## Approval gates

Ask for any missing authorisation before: publishing or sending to a named destination, changing anything in production, destructive deletion or rewriting history, credential, account or security changes, and materially costly workloads. Name the concrete action and its effect when you ask.

- Approval is scoped to the action, resources and destination it was given for, and it holds through retries within that scope.
- A request to implement something does not authorise unrelated external actions. A local migration being approved does not approve the production one.
- Authorised local edits (including replacing file contents as part of the change), codemods against disposable local fixtures, and relevant checks may proceed.
- When authorisation is unclear, prepare a reviewable result first, ask before the dependent action, and keep doing independent work while you wait.

## Work packets

Every packet must stand on its own:

```text
Packet ID:
Objective:
Context:
Files / sources:
Ownership:
Do:
Do not:
Expected output:
Verification:
```

Good packets with disjoint ownership: codebase discovery, dependency or API research, an implementation slice, tests and fixtures, docs and examples, a UX or product review, a security or risk review, final verification.

For code-editing packets, assign non-overlapping files or modules. Tell each worker it isn't alone in the codebase, must not revert others' edits, and must adapt to concurrent changes.

## Subagents

When subagents are available and authorised:
- Spawn only concrete, bounded subtasks that are worth it.
- Keep blocking, critical-path work local; delegate side work that can run while you make progress.
- Avoid duplicate work across agents.
- Let workers edit directly only when their write scope is clear and disjoint.
- Wait for a subagent only when its result is needed for the next critical-path step.

Without subagents: do each packet as an isolated pass, read only the files that packet needs, write its notes under `results/`, and integrate only once the packet outputs are separate.

## Integration

After the packets finish, write:

```text
Accepted:
Rejected:
Conflicts:
Decisions:
Final changes:
Remaining risks:
```

Resolve conflicts explicitly. When two packets disagree, check the authoritative source before choosing.

## Verification

Run the narrowest reliable checks first, then widen as the risk warrants: unit tests for touched code, typecheck or lint, build, a browser or UI smoke test, a script dry run, a source citation check, a migration dry run, or a manual checklist for non-code work.

Report skipped checks honestly. The workflow isn't complete until evidence shows the original success criteria are met.

## Reusable recipes

When a run produces a useful pattern, save a short recipe (for example `.workflow/recipes/<name>.md`) with its trigger, plan shape, packet list, verification checklist and known risks. Never save transcripts, secrets, bulky logs, credentials or sensitive personal details.
