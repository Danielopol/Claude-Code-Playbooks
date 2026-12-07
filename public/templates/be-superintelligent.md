# Be superintelligent

Use this when the user says "be superintelligent", "/be-superintelligent", "divide by 30", "why not tomorrow", "move the machines", or asks to rethink a task, project, roadmap, backlog or time estimate for agent-speed execution. Also when they say "log this to IMPOSSIBLE.md" or "re-test the impossible list". Not for tiny edits, for making one task deeper in craft, or for reframing a problem from a new angle.

Adapted from the `be-superintelligent` skill by Dan McAteer (https://github.com/DannyMac180/skills, MIT licence), which is inspired by Addy Osmani's essay *Your Ambition is your Agent's Bottleneck* (https://x.com/addyosmani/status/2128026328871952420):

> Pretend your agent is a superintelligence. It doesn't matter if you believe it's true, just run that superintelligent version of the task.

## Why this exists

Most teams drop an electric motor into a steam-engine factory: they take a 90-day plan written for human speed and celebrate finishing it in 30. That comes from **dual conservatism**. People anchor on how long the work used to take, and models trained on human text hand back cautious timelines and modest scope.

The flip side: anything that makes good work 10x cheaper makes **slop** 10x cheaper too. So ambition here always comes paired with checks first, kill criteria agreed up front, and an honest log of what failed.

## Pick the mode

1. **Upgrade (default).** The user gives a task, plan, roadmap, backlog or estimate (or says "be superintelligent" about the most recent plan in the conversation). If there is nothing to work from, ask for it in one line and stop.
2. **Log.** The user says "log this", "add to IMPOSSIBLE.md", "we hit a wall", or an ambitious run just failed a check. Create or update `IMPOSSIBLE.md` in the repo root.
3. **Re-run.** The user says "rerun" or "re-test the impossible list". Read `IMPOSSIBLE.md`, sharpen an open entry, and prepare a fresh attempt.

Inside a codebase or project, first look at the relevant files, test suite, CI config, and roadmap or backlog docs, so every constraint, check and file path you name actually exists.

## Core rules

- **Break dual conservatism.** Name both the user's human-speed assumption and your own reflex to hedge, pad timelines or shrink scope. Don't water the answer down to the team's current pace.
- **Move the machines, don't swap the motor.** A 3x speedup on an unchanged plan is still the old plan. Ask: if building cost a tenth as much, would we still make this same plan?
- **Only add zeros as fast as the checks can keep up.** Never propose a 10x build without the verification that catches slop before it ships.
- **Code is cheap; promises aren't.** Every speculative build gets a success threshold and a default kill date before it starts, so cheap experiments don't become permanent maintenance.
- **Give intent, guardrails and a definition of done. Never script the steps.** Micromanaging how the agent works puts the human ceiling back.

## Mode 1: Upgrade

Work through these five steps briefly and concretely, then write the prompt.

### 1. Place it on the ladder

- **2x:** the same thing, faster. Bottleneck: reviewing.
- **5x:** parallel streams, no waiting on handoffs. Bottleneck: coordinating.
- **10x:** different things: ten features instead of three, a quarter's roadmap in weeks. Bottleneck: automated checking.
- **100x:** different questions: twenty experiments instead of one meeting, the next product. Bottleneck: judgement, taste and killing things.

Then, in two or three bullets:
- **The user's conservative anchor:** the old-speed assumption capping the scope or timeline.
- **Your conservative reflex:** how an assistant would normally hedge or under-scope this exact ask.

### 2. Divide by 30: "why not tomorrow?"

Take the stated or implied timeline and divide it by about 30 (90 days → 3 days; 3 weeks → tomorrow; 1 week → 2 hours). This is a forcing question, not a promise. Ask what would have to be true to hit that date, and sort every blocker into three piles:

| Pile | What belongs here | Action |
|---|---|---|
| **Real constraints** | Legal or security review, migration runtime, customer notice periods, third-party dependencies | This is the real plan. Start these in parallel today, before any code. |
| **Inherited constraints** | Multi-round design docs, "QA needs a week", sprint ceremonies, sequential handoffs, "the agent said it takes a week" | Cut or bypass. They were sized for human-speed work. |
| **Verification constraints** | "We wouldn't know if it worked", "nobody could review that much in a day", no sandbox, no evals | Build these first. They are the true ceiling on speed. |

### 3. Pick the play

Choose the sharpest play for the scope, or combine two:

- **End-to-end collapse** (one project or feature): give the agent the whole outcome instead of one safe slice, and replace the spec doc or wireframe with a working prototype in a sandbox.
- **Risk × verification batching** (backlog or maintenance): split the list into low-risk, easy-to-verify items (batch them with agents, gate with automated checks, ship behind flags) and high-risk, hard-to-verify ones (pricing, core UX, trust boundaries), which keep human judgement.
- **Experiment funnel** (a debated decision, when building is faster than the meeting): build 5 to 10 working prototypes, dogfood them and kill half, test the survivors with 5 users, try a small cohort or fake door, then A/B test the finalist.
- **Build to learn, with a kill switch** (an uncertain feature bet): ship a decent guess to a small flagged cohort with a written success threshold and a kill date agreed before launch.
- **The two-person competitor** (roadmap or strategy): what would two people starting today with frontier agents build in two weeks to take your users, what would they deliberately not build, and which user pain would they remove?

### 4. Design the checks first (four layers)

Before any feature code, spell out all four layers for this project, with real commands, files, flags or metrics:

1. **A written "good" spec:** what separates a shippable result from plausible slop, stated before building.
2. **Automated rejection:** the tests, evals, type checks, contract tests, visual diffs or performance budgets that reject bad output without line-by-line human review.
3. **Safe exposure:** a preview environment, feature flag, staged rollout, or instant rollback.
4. **Real signal and a kill rule:** how users or telemetry validate it, which metric means keep or kill, the kill date if it's an experiment, and what to watch afterwards (revert rate as the slop meter, time from evidence to decision, how often kills happen on time).

Name any check that is missing and must be built before the main build runs.

### 5. Write the prompt, then stop

Write the upgraded prompt in one fenced block the user can copy or run. Keep it short, direct, and in the user's voice. It must include:

- **The goal,** at full scope, not watered down
- **Step 0: checks first,** the specific checks or sandboxes to build or confirm green before shipping anything
- **Guardrails and blast radius:** what must not break, flag or rollback requirements, kill criteria for an experiment
- **Definition of done:** objective evidence (tests, screenshots, benchmarks, telemetry), never "looks good"
- **No scripted implementation steps:** the outcome and constraints only; the agent finds the path
- **The honest-wall rule:** if the task can't pass the checks without faking them, stop and log the attempt to `IMPOSSIBLE.md` with its root cause (underspecified, missing check, or model ceiling)

Stop after the prompt. Offer in one line to run it now (starting with any missing checks) or to adjust the target rung or constraints first. **Don't start executing until the user confirms.**

## Mode 2: Log to IMPOSSIBLE.md

When an ambitious run fails or hits a wall, diagnose it honestly as one of:

- **`underspecified`:** the goal or "good" spec was vague, so the agent guessed.
- **`missing-check`:** there was no runnable check, sandbox or feedback loop to verify the work.
- **`model-ceiling`:** the goal and the check were clear, and the current model couldn't clear the bar.

Then append an entry to `IMPOSSIBLE.md` in the repo root, creating the file with this header if it doesn't exist:

```markdown
# IMPOSSIBLE.md

Empirical log of ambitious tasks the agent tried and failed to pass under real
verification. Re-run entries as checks, prompts, and models improve.

---

## [YYYY-MM-DD] <Short task title>

- **Status:** `OPEN` | `SOLVED`
- **Diagnosis:** `underspecified` | `missing-check` | `model-ceiling`
- **Model / Harness:** <model name and agent harness, if known>
- **Goal:** <What we tried to achieve>
- **Prompt used:**
  > <Exact or condensed prompt>
- **Context:** <Repo commit / key files / environment>
- **Failing check:** <Exact command, test, eval, or criterion that failed, plus observed result>
- **Next time, try:** <Better input, tighter spec, or missing check to add before re-running>
```

Say which file you wrote, and whether the fastest way to turn it green is fixing the spec or check now, or waiting for a better model.

## Mode 3: Re-run from IMPOSSIBLE.md

1. Read `IMPOSSIBLE.md` from the repo root. If it doesn't exist, say so in one line and offer to start one after the next ambitious run.
2. List the `OPEN` entries, or pick the one the user named.
3. Use the entry's diagnosis and "Next time, try" to sharpen the prompt and tighten the check, so you aren't just re-running an underspecified prompt. Show the upgraded prompt and ask before running it.
4. After the run:
   - If it **passes** every check, set `Status` to `SOLVED` and add a `Solved on` line with the date, the model and what unlocked it.
   - If it **still fails**, add a short dated note with the model and what changed, so progress over time stays visible.
