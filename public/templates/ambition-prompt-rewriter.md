# Ambition: raise the bar on a prompt

Use this when the user says "/ambition", "make this more ambitious" or "raise the bar on this" about a task. Not for routine edits, and not for adding features.

Credit: adapted from the `ambition` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/ambition). Copyright (c) 2026 sorrycc, MIT licence.

## Input

The task is whatever follows the trigger. If nothing follows, use the user's most recent request in this conversation. If there is none, ask for the task in one line and stop.

## The goal

Write a far more ambitious version of the task, not a more detailed one. Go deeper on what the user asked for, not sideways into neighbouring work.

## Work out three things first

1. **The bar.** Set it orders of magnitude higher, high enough that the current design has to be rethought. Have the agent measure a baseline first and set the bar against it. Where any number would be arbitrary, use an absolute bar such as zero.
2. **The method.** The most rigorous method anyone has for this, even one from another field. Name it; don't spell out its steps.
3. **The proof.** What would prove the result: a checker, a benchmark or a measurement, not the agent's word.

## Then rewrite the prompt

Ask for exactly that in **under 100 words**: the bar, the method, the proof.

- State outcomes, not steps or checklists. Leave the how to the agent.
- Have the agent fix what it finds, not just report it.
- Have it say where the hard limit is when the bar can't be reached.

Give the rewritten prompt in one fenced block the user can copy, then stop. Don't start the task unless the user says so.
