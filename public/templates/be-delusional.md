# Be delusional

Use this when the user says "be delusional", "/be-delusional", "10x this", "100x this" or "push this harder" about a task or an improvement. Not for routine edits, for adding scope, or for a cautious patch.

Adapted from the `be-delusional` skill by Dan McAteer (https://github.com/DannyMac180/skills, MIT licence), inspired by a post from Lauren Tan (@poteto, https://x.com/poteto/status/2126754224843473374), which opens:

> your prompts should feel a little delusional

Her examples: make this 100x faster; delete half the codebase without breaking anything; turn every bug we've ever fixed into a property test; find all the implicit invariants and prove them or find counterexamples.

## Why

Incremental prompts get incremental work. "Make this a bit faster" gets a small tweak. "Make this 100x faster" forces profiling, a new algorithm, and deleting whole layers. Landing even a third of the way to a 100x goal beats a 20% goal by an order of magnitude, as long as the aggressive target is locked to an invariant that can't be broken and a real way to check the result.

## Input

The task is whatever follows "be delusional". If nothing follows, use the user's most recent request in this conversation. If there is none, ask for the task in one line and stop.

Inside a codebase or project, first look at the relevant files, benchmarks, git history or tests, so the new target rests on real numbers.

## Delusional, not reckless or bloated

- **Push the same axis by an order of magnitude; don't add scope.** Escalate speed, simplicity, coverage, reliability, cost or rigour. Never bolt on unrelated features or side quests.
- **Extreme target, ironclad invariant.** Every delusional prompt pairs an unreasonable goal with a guardrail that can't be broken: "without breaking any existing behaviour", "zero regressions on the test suite", "prove it or produce a concrete counterexample". Without the guardrail it's vandalism; with it, it's a forcing function.
- **Concrete and falsifiable.** No "make it world-class" or "dramatically improve". Use numbers (10x, 100x, 50% deleted, 0 remaining), universal scope (every, all) or formal criteria.

## Steps

Before rewriting the prompt, answer four questions briefly and concretely:

1. **The tame ceiling.** What modest improvement is the request quietly settling for, and what small local tweak would it invite?
2. **The order-of-magnitude lever.** Pick the sharpest escalation (or two that reinforce each other) and state the new target:
   - **10x-100x leap:** push a measurable number (latency, throughput, memory, cost, build time, bundle size, token use) far past what tuning can reach.
   - **Radical subtraction:** delete 50% or more of the code, config, dependencies or workflow steps while keeping every required behaviour.
   - **Total systematisation:** instead of fixing or testing one case, sweep the whole history or surface (every past bug in the git log, every endpoint, every config flag) into permanent automated checks or property tests.
   - **Proof or counterexample:** instead of spot-checking edge cases, find the implicit invariants and formally verify them, fuzz them, or produce concrete counterexamples.
3. **The hard invariant.** What must stay strictly true so the push can't cheat by cutting corners, quietly dropping edge cases or breaking callers?
4. **The proof bar.** What objective measurement, test suite, diff stat or counterexample search proves success? Also name the **honest floor**: if the full target hits a real physical, algorithmic or architectural wall, what evidence shows the true ceiling, so the agent stops with a verified win instead of faking one?

## Rewrite

Write the upgraded prompt in one fenced block the user can copy or run. Keep it short, direct, and in the user's voice. It must include:

- The order-of-magnitude target (a concrete number or a universal scope)
- The starting baseline, or the source of truth to measure from
- The invariant that can't be broken
- The proof bar, including the requirement to prove the true ceiling if the full target turns out to be impossible

Stop after the rewrite. Offer in one line to run it now. **Don't start executing unless the user says so.**
