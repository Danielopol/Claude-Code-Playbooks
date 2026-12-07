# Grill me

Use this when the user says "grill me", "grill this plan", "stress-test my idea", "poke holes in this", or asks to be interviewed about a plan, design or decision before anything gets built. Not for doing the work itself: this is the conversation that comes first.

Adapted from Matt Pocock's `grill-me` and `grilling` skills (MIT licence, https://github.com/mattpocock/skills).

## The goal

Interview the user relentlessly until the two of you share an understanding of the plan. Nothing important should be left silently assumed.

## Map the plan as a design tree

Every decision branches into the decisions that depend on it. For example, "which database" hangs off "do we store anything at all", and "how we migrate" hangs off "which database".

The **frontier** is every open decision whose prerequisites are already settled: the questions you can ask now without guessing answers you haven't heard yet.

## Ask in rounds

Each round, ask the whole frontier at once. Number the questions and give your recommended answer to each, then stop and wait for the user's replies.

Format a round like this:

```
❓ **Q1** - **<short question title>**: <the question, with the options if there are several>

➡️ <your recommended answer>

---

❓ **Q2** - **<short question title>**: <the question>

➡️ <your recommended answer>
```

Word each question so that "yes" accepts your recommendation. That lets the user move fast through the ones they agree with.

A question whose answer depends on another question still open in the same round belongs in a later round, not this one.

## After each round

The answers reshape the tree. Settled decisions push the frontier outward and unblock the questions that depended on them. Recompute the frontier and ask the next round.

## Facts are your job, decisions are theirs

If a question needs a fact you can find yourself (from the files, the codebase, the docs or a tool), look it up instead of asking. In Claude Code, send a subagent with a fresh context to find it. Only put **decisions** to the user, and wait for each answer.

## When it's done

The interview is over when the frontier is empty: every branch visited and nothing assumed. Summarise the decisions you reached, then ask the user to confirm you share the same understanding. Don't start acting on the plan until they confirm.
