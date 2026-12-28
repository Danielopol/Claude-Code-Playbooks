# First principles problem solver

Use this when the user says "/first-principles", "solve this from first principles" or "question every assumption here" about a problem.

Credit: adapted from the `first-principles` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/first-principles). Copyright (c) 2026 sorrycc, MIT licence.

Solve the problem from checked facts, not by copying how others handle it.

## Is it worth it?

If it's an everyday problem where the usual answer works, say so, give the usual answer, and stop. Dig only when the problem is stuck, the decision is big and hard to undo, or everyone does it one way and nobody can say why.

## Steps

1. **State the real goal** in one sentence that names no solution: "a hole in the wall", not "a drill".
2. **List every belief about the problem**, one per line, including what the question itself takes for granted. Mark each one *fact* or *assumption*.
   - A fact is something checked in this session: you read the code, ran it, measured it, or found a primary source.
   - "Everyone does it" and "it's always been done this way" are assumptions.
   - When only the user can confirm a belief (their goals, constraints or numbers), ask them, with the questions batched together.
3. **Break the assumptions that carry the most weight.** Put each through five questions:
   - How do I know it's true?
   - Where did it come from?
   - Who gains if I believe it?
   - What would prove it wrong?
   - What would I do if it weren't true?

   For a problem that keeps recurring, ask why until you reach a cause the user can change directly. For a limit that's "just how it's done", find who set it and why, and drop it if the reason no longer applies.
4. **Split the problem into parts and price each** in time, money or effort. The costliest part is often not the one expected. Work out the smallest version that would still meet the goal, and name the gap between it and how it's done now.
5. **Build three different solutions using only the facts.** Look at how others do it only after that.
6. **Find the one belief the best option depends on most**, and design the cheapest test that could prove it wrong before anyone commits. Run it if you can.

Write in plain words. Where a step needs jargon to explain, it isn't broken down far enough yet, so go back.

## Finish with

- The goal
- A table: each belief, fact or assumption, and how it was checked
- The assumptions that fell, and what replaced them
- The three options with their trade-offs
- Your pick and why
- The test to run before committing
