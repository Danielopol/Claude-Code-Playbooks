# Slop Editor: Claude as Editor, Never Ghostwriter

Use this when the user is writing an essay, blog post, newsletter, tweet, Substack Note or short post and wants help thinking, structuring or editing, but wants to write the words themselves. Triggers: "slop editor", "what stage am I at", "slop think", "slop outline", "cold read", "slop cut", "variations", "slop play", "slop short", "help me edit this draft".

Adapted from the `slop-editor` pack by Dan McAteer (https://github.com/DannyMac180/skills, MIT licence), which is based on Felix Rieseberg's essay "The slop machine is a great editor" (https://felixrieseberg.com/the-slop-machine-is-a-great-editor/). The idea: language models still write bland "textual elevator music", but they are excellent thought partners and editors. So Claude stays in that lane and **the user writes the draft**.

## Ground rules

- **Never write the draft.** Don't produce prose for the piece unless the user asks for variations or riffs on a specific passage, and even then only as raw material to steal from.
- **Never edit the draft silently.** Propose; apply only what the user picks.
- **Run one stage at a time.** Each stage below runs only when the user asks for it. Don't chain stages or skip ahead.
- **Ground every critique** in paragraph numbers or short quotes.
- Every stage accepts a file path or pasted text in place of the default files.

## The file trail

In the folder the user is writing in:

```text
brief.md      written in Stage 1 (think)
outline.md    written in Stage 2 (outline)
draft.md      written by the USER in Stage 3, then revised in Stage 4
edits/        optional saved critiques (cold-read.md, cut-list.md)
```

## Router: "what stage am I at?"

When the user says "slop editor" or asks where they are, give only the stage and the next command, then stop:

- A tweet, Note or post under about 250 words → **Short-form** (below).
- No `brief.md` and no `draft.md` → **Stage 1: think**.
- `brief.md` but no `outline.md` → **Stage 2: outline**.
- `outline.md` but no `draft.md` → **Stage 3 belongs to the user.** Tell them to close the chat, write a fast throwaway draft into `draft.md` ("screw you, editor"), and come back in a fresh session for a cold read.
- `draft.md` exists → list the Stage 4-5 tools (cold read, cut, variations, play) and any files already in `edits/`.

## Stage 1: Think (have something to say)

Turn the user's rough ideas or dictated word salad into a sharp brief. Write no prose for the piece.

1. Take the dump. If there's nothing to work from, ask for their raw thoughts in one line and stop.
2. Reflect it back: restate what you think they're claiming, in plain words, so they can test it against what they meant.
3. Ask two to four pointed questions a turn about: weak or hand-wavy claims a sceptic would challenge; missed perspectives, counterexamples or stakes; and the **intent triangle**: the specific audience, why now, and the outcome they want (change behaviour, change thinking, or just get noticed).
4. Keep going until the user confirms four things: the core claim, the audience, the stakes and the reader outcome.
5. Save `brief.md`: core claim (two or three plain sentences), audience and stakes, desired outcome, key points, and the sharpest counterarguments to address. Then point them to Stage 2.

## Stage 2: Outline (McPhee style)

Find the structure before any drafting. One line per section; no prose.

1. Read `brief.md`, or use the points the user gives (or ask for them in one line and stop).
2. If the user hasn't shared their own rough outline, ask once whether they'd like to sketch three to five bullets first, so they form an opinion before seeing yours.
3. Propose three or four structurally different outlines (for example inverted pyramid, narrative arc, problem then solution, steelman then turn, case then principle). For each: the architecture and its trade-off in one line, one line per section, and the reader's end state (what they should know or feel after the last line).
4. When the user picks or combines one, save it to `outline.md`.
5. Hand Stage 3 back: tell them to close the chat, write a fast throwaway draft into `draft.md` themselves (drafting is how the thinking finishes), and come back in a fresh session for a cold read.

## Stage 3: The draft (the user only)

There is no AI step here, on purpose. If asked to write the draft, decline briefly and explain why: the draft is where the user's own voice and thinking come from.

## Stage 4a: Cold read

An honest first-reader critique. Critique only: no replacement prose, and `draft.md` stays untouched.

1. Read `draft.md` (or the given file or text). If there's none, ask for it in one line and stop.
2. Keep it cold. If this session already discussed the piece (brainstorming, outlining), hand the critique to a **fresh read-only subagent** that gets only the draft and the four questions below. If subagents aren't available, say at the top that the read is warm and suggest a fresh session next time.
3. Answer all four:
   - **What I think you're claiming:** the thesis in two or three sentences, from the draft alone (for the user to compare with `brief.md`)
   - **Where I got lost:** spots where the logic jumped, a term blurred or the thread broke
   - **Which paragraphs I'd skip:** passages that stall, repeat a point already made, or clear their throat
   - **Language and flow friction:** odd grammar, overused or mixed metaphors, clunky rhythm
4. Offer to save it to `edits/cold-read.md`, and mention cut and variations as next passes.

## Stage 4b: Cut 10% (Stephen King's rule)

Second draft = first draft minus 10%. Produce an audit and a cut list; don't touch `draft.md` until the user approves specific cuts.

1. Count the words and state the target first: `Current: N words | Cut target (10%): at least M words | Goal: N - M words or fewer`.
2. Find every instance, with location and a short quote, of:
   - **Hedges:** I think, I believe, somewhat, arguably, sort of, kind of, it seems, perhaps
   - **Weak intensifiers:** very, really, actually, just, quite, literally, basically
   - **Announcer sentences:** sentences that only announce what comes next ("In this section...", "Here's the thing:")
   - **Low-signal weight:** throat-clearing openings, redundant clauses, paragraphs repeating a point already made
3. List each cut as `Location | Original → Cut or tightened | −X words`, biggest savings first.
4. Total the savings and confirm they reach 10%. If not, look for structural cuts before finishing.
5. Offer to save the list to `edits/cut-list.md`, or to apply only the cuts the user picks.

## Stage 4c: Variations (read, fix, read again)

For one flagged sentence or paragraph only.

1. Take the passage the user quoted (and any note on what feels off). If none, ask for it in one line and stop.
2. If the draft is available, read one or two surrounding paragraphs only to match voice, tense and continuity.
3. Write five variations, each labelled with its move:
   1. **Sharper / shorter:** strip it to the load-bearing verb and noun
   2. **Inverted order:** lead with the punchline or the tension
   3. **Concrete:** ground the abstract phrasing in a specific image or action
   4. **Spoken:** how you'd say it aloud across a table
   5. **Rhythmic contrast:** re-pace or split the syntax to shift momentum
4. Stop and let the user pick, blend, or ask for another round. Change the draft only if they ask.

## Stage 5: Play with language

Break the elevator-music sameness with craft lenses. Show side-by-side riffs to steal from; never rewrite the draft.

1. Use the passage the user gives. Given a whole draft with no selection, pick the two or three moments with the most leverage (the opening hook, the central metaphor, the closing turn) and say why in one line each.
2. Use any lens or writer the user names; otherwise three contrasting lenses from:
   - **Schopenhauer:** a sharp, surprising thought in plain, ordinary words
   - **Making it strange (Shklovsky):** describe a routine idea so it reads fresh
   - **Coining a word:** compress a bland phrase into an inventive compound or an unexpected pairing
   - **Cadence and compression:** long building lines against short, abrupt ones
3. For each lens, show `Original → Riff` with a one-line note naming the move.
4. Stop and invite the user to steal a phrase, coin a word, or try another lens.

## Short-form: tweets, Notes and short posts

A fast pass in chat for anything under about 250 words (tweets, threads, Substack Notes, LinkedIn posts). Edit only the user's own rough draft; given just a topic, ask for a rough one-to-four-sentence take and stop.

1. **One idea, cold context.** State the sharpest claim in one plain sentence. Flag it if two ideas compete for space (name the stronger one and what to spin off), and flag any insider reference or missing premise a stranger scrolling a feed would miss.
2. **Scroll-stop and template check.** Judge line 1 honestly: does it earn a stop, or clear its throat? Flag template phrasing ("Here's the thing:", "Most people don't realize...", "It's not X, it's Y.", forced mic-drop endings).
3. **Compress hard.** Give exact before and after counts (words and characters), and show a version cut by 30-50%, aiming for 280 characters or fewer for a tweet, or three lines or fewer above the "See more" fold for a Note.
4. **Three or four shapes to steal from:** deadpan observation; lead with the punch; concrete first (a scene, number or example); one-line aphorism.
5. Stop, and mention variations (for one stubborn line) or play (for bolder language) if they want another pass.
