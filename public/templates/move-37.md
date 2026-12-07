# Move 37

Use this when the user says "move 37", "/move-37", "give me a Move 37", "reframe this problem", "what am I missing", or asks for unconventional approaches to a problem or a task they're about to hand an agent. Not for routine edits, formatting, or an architecture that is already settled.

Adapted from the `move-37` skill by Dan McAteer (https://github.com/DannyMac180/skills, MIT licence). The name comes from AlphaGo's 37th move against Lee Sedol in 2016: a move human players would almost never choose, which reshaped the board and won the game. AlphaGo didn't get there by "being creative" in one pass. It knew what humans would play, searched branches outside that, and kept only the moves that actually won. This template reproduces that mechanism before any code is written.

## Input

The problem or proposed task is whatever follows "move 37". If nothing follows, use the user's most recent request in this conversation. If there is none, ask for the problem in one line and stop.

Inside a codebase or project, look at the relevant files first so every move is grounded in what exists.

## First: is this a Direct-Move trap?

Before searching for novelty, check whether the request is a **Direct-Move trap**: a concrete bug fix, a standard security or compliance flag, or a fixed external contract (RFC escaping, cookie flags, webhook signature checks) where the conventional fix is already small, deterministic and close to optimal.

If it is:
- State the real problem and why the conventional fix wins.
- Name one upstream check (a lint rule, a library swap, a regression test) so this class of bug doesn't come back.
- Say plainly that you won't invent a contrived Move 37, recommend the direct fix, and stop for confirmation.

## Steps (for everything else)

### 1. Separate the problem from the proposed fix

In two or three sentences, state the underlying outcome and the measurable pain, without mentioning the user's proposed mechanism.

### 2. Surface assumptions and ban the obvious answers

- **Hidden assumptions (2-3):** the unspoken constraints in the framing: timing, ownership, data model, trust boundary, or who does the work.
- **The banned set (3-4):** the obvious answers a senior engineer or the top comment on a forum would give, including standard best-practice alternatives, not just the user's idea. Move 37 must not be any of these, or a thin reskin of one.

### 3. Search five directions, then kill the weak ones

Write one concrete candidate for each of the five axes below, one or two lines each, as `Axis -> Candidate -> Verdict`:

1. **When the work happens.** Move it to another stage: compile time, write time, ingest time, deploy time, or an audit afterwards instead of at runtime (or the reverse).
2. **What it's made of.** Change the data structure, file format or runtime so the hard part disappears as a side effect: a live service becomes a static file, a UI becomes a diffable file or URL, a query becomes a pre-shaped log or a local engine.
3. **Who's in control.** Flip who starts the action, who holds the state, or which way data and authority flow: pull instead of push, client instead of server, act-then-record instead of ask-first, capabilities the consumer pulls instead of central config.
4. **Where the boundary sits.** Change the product rule, SLA or interface so the expensive requirement stops existing, instead of engineering around it.
5. **A mechanism from another field.** Borrow something proven elsewhere: compilers, double-entry ledgers, game engines, epidemiology, aviation checklists, shadow traffic replay, capability tokens, property-based proofs.

Then apply these kill rules hard:
- **Cliché kill:** anything in the banned set, any generic "put an AI agent in the loop", or a buzzword rewrite (event sourcing, microservices, CRDTs) unless it genuinely collapses the complexity.
- **Leverage kill:** anything that doesn't beat the direct fix by a step change, such as deleting a whole subsystem, removing a whole class of failure, or moving cost, latency or effort by about 10x.
- **Grounding kill:** anything vague, science-fiction, impossible to test within a day, or dressed in borrowed jargon that doesn't fit the mechanism.

Promote the single sharpest survivor to **Move 37**.

### 4. Present three moves

1. **The Direct Move (baseline):** the strongest version of the conventional approach. It anchors the comparison, so the novelty has to earn its place.
2. **The Upstream Move:** make the problem disappear by fixing an upstream cause or removing a layer.
3. **Move 37:** the survivor from step 3. It should surprise an experienced practitioner and still be easy to defend once explained.

For each one:
- **Core move:** the concrete mechanism, naming real files, protocols, data shapes or workflows
- **Assumption it breaks** (moves 2 and 3): which default it rejects
- **Why it beats the baseline:** the structural advantage it unlocks
- **Sharpest failure mode:** the most realistic way it breaks or backfires
- **First cheap test (a day or less):** one falsifiable check or spike to try before committing

### 5. Recommend and stop

Give a two- or three-sentence recommendation: which move (or combination) you would pick, and why. If the Direct Move or the Upstream Move genuinely wins, say so.

Then stop. Ask which move the user wants to pursue. **Don't write code or start executing until they choose.**
