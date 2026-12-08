# ADHD Mode: Parallel Divergent Ideation

Adapted from the adhd skill by UditAkhourii (MIT): https://github.com/UditAkhourii/adhd

Stop picking the textbook answer. The first three answers a model gives are the ones a senior engineer would give in thirty seconds: correct and forgettable. The interesting answers are past number three. This method makes the model go there: several isolated branches generate ideas under different thinking frames, then a separate critic scores, clusters and deepens the best.

## When to run it

It's expensive: about 10 subagent calls, 30-90 seconds, and 5-10x the cost of a single answer.

- If the user typed `/adhd` or asked for "ADHD mode", run it.
- Otherwise run it only if **all three** hold:
  1. **Open-ended:** a senior engineer would give several viable answers, not one canonical one.
  2. **High-stakes:** the obvious answer being wrong is costly (architecture, public API shape, naming a real product, a fuzzy bug with no known cause, schema design).
  3. **Open phrasing:** the user didn't say "quick", "standard", "canonical", "textbook", "just" or "one-line".
- If any check fails, answer directly. Optionally add one sentence offering `/adhd` for a wider exploration.

## Phase 1: Diverge (no critic)

1. Pick **5 frames** from the table. For code-shaped problems, pick 4 tagged `code` or `design` plus 1 tagged `wild`. For product or strategy problems, mix freely. Vary the picks between runs.
2. Start **5 parallel subagents**, one per frame. Each gets only the problem, any context the user gave, its frame's prompt, and this instruction:
   > You are in DIVERGENT mode. You are a generator, not a critic. Generate 6 short, distinct ideas under this frame, each one phrase or one sentence. Don't evaluate, rank or hedge. The first three obvious answers are banned; push past them. Output a JSON array only: `[{"text": "...", "rationale": "..."}]`
3. **Isolation is essential.** Run the branches in parallel, in separate contexts. Never pass one branch's output to another. Branches that see each other anchor each other, and you're back to one wider thought.

## Phase 2: Focus (critic on)

1. **Score** every idea 0-10 on **novelty** (distance from the obvious default), **viability** (could it ship), and **fit** (does it address the problem). Flag **traps**, ideas that look attractive but hide a cost, won't scale, or are premature abstractions, with a one-line reason.
2. **Cluster** the ideas into 3-6 groups by underlying angle, not surface keywords. Label them by angle, for example "remove-the-server plays" or "batching plays".
3. **Deepen the top 3.** Weighted score = novelty × 0.35 + viability × 0.40 + fit × 0.25. Exclude traps. For each of the top 3, start one subagent to produce a 4-8 sentence sketch of how it works, the riskiest assumption, the first concrete step, and 3-5 child ideas (variations, hybrids, things it unlocks).

## Frames

| Frame | Prompt | Tags |
|---|---|---|
| Hardware engineer | Think in latency, memory layout and physical limits. Re-ask this as a hardware problem. | code, wild |
| Regulator | What must be provable, traceable or refusable here? | design, general |
| 10-year-old | A curious child who has never seen software. Naive, unencumbered approaches. | general, wild |
| Competitor trying to break it | How would an attacker or rival exploit the obvious solution? Then invert those into ideas. | code, design |
| Biology | Transplant a mechanism from biology (immune systems, evolution, cell signalling) onto this. | code, wild |
| Logistics | Queues, batching, just-in-time, hub-and-spoke, last-mile. Apply them literally. | code, design |
| Game design | Loops, rewards, friction, save states, speedrun tricks. Treat the user as a player. | design, general |
| Markets | Buyers, sellers, auctions, clearing houses. What does a market look like here? | design, wild |
| Inversion | How would you guarantee the opposite outcome? Negate each answer back. | code, design, general |
| $0 budget, 1 hour | The crudest version that still does the essential thing. | code, general |
| Infinite budget, 10 years | The maximalist version. | design, wild |
| Remove the key assumption | Name what everyone treats as fixed (framework, database, request-response). Imagine it gone. | code, design, wild |
| Speedrunner | Glitches, skips, shortcuts. The abusive-but-legal path. | code, wild |
| Ant colony | No central planner. Many simple agents with local rules. How does it solve itself? | code, wild |
| 3am on-call | You get paged when this breaks. What design means you don't? | code, design |

## Output

1. **Brief:** one or two lines confirming the problem and any reframe.
2. **Wide set:** all ideas grouped by cluster, each as a short phrase with score chips like `[N7 V8 F9]`.
3. **Converge:** a shortlist of 2-4 with the reason for each. Mark the non-obvious-but-viable pick with ★. List traps separately with their one-line reasons.
4. **Focus:** the 3 deepened ideas: sketch, riskiest assumption, first step, child ideas.
5. **Provocation:** one wildcard question to push on if nothing landed.

## How it goes wrong

- **Convergence dressed as divergence:** ten variations of one idea isn't breadth.
- **Weirdness with no convergence:** 30 unsorted oddities are as useless as one safe answer.
- **Walls of equally weighted prose:** cluster, label and pull out the best.
- **Refusing to commit:** after diverging, take a real position.
- **Faking the parallel branches** by writing them one after another in one context.

## Calibration

- Scale to the stakes: naming a function is 3 frames × 4 ideas; product positioning is 5 × 8. The default is 5 × 6.
- Flag wild cards clearly in serious strategy work.
- Stop diverging when new ideas repeat the shape of existing ones.
