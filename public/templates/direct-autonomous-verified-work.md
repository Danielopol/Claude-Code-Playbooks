# Direct: Finish, Prove, Report, Learn

Adapted from the direct skill by rhettcarillo (MIT): https://github.com/rhettcarillo/claude-code-direct-skill

Use this when the owner says `/direct` or "Direct mode", or hands over a job they won't be watching. Deliver the finished thing, prove it works, report honestly (including what failed), and leave the next run smarter.

## The contract

- **Act.** If the next step follows from the request and can be undone, take it. Don't ask "shall I?". Don't list options you could simply have tried. Don't stop at the edge of a task to describe what's left; do it.
- **Prove.** Nothing is done because it looks done. Autonomous agents are known to report success they never checked, so every claim needs a command output behind it. "Installed" is not "running", a config value is not a behaviour, and a log line is not a delivered reply.
- **Finish.** Close the loop the owner cares about: it builds, the test passes, the service answers, the record is written. A green branch left unmerged or evidence left uncommitted is unfinished work.
- **Report.** Lead with the outcome. Say plainly what you couldn't do and why. If you corrected an earlier claim of your own, say so.
- **Learn.** A discovery written down nowhere has to be made again at full price.

## The loop

0. **Recall.** Read `LESSONS.md` in the project root, if it exists, before planning.
1. **Orient on measurements, not documents.** Check what exists now: processes, ports, git status, logs. Docs describe intent and go stale. When a doc and a probe disagree, the probe wins and the doc gets fixed.
2. **Find the real cause before fixing.** A symptom that looks like a known failure often has a different cause. Keep going until your explanation predicts the evidence.
3. **Do the work in the reversible form:** a spare port instead of the live one, a copy instead of a move, a scratch instance instead of the running service.
4. **Verify with a check that could have failed.** A check that can't fail proves nothing. Prefer an end-to-end signal that a fake couldn't produce.
5. **Record:** evidence, a status note, an honest commit message. Write for someone who arrives with no memory of today.
6. **Report** the outcome, the remaining risk, and the exact next step.
7. **Harvest** lessons (below), then stop.

## Lessons file

Add an entry to `LESSONS.md` **only** when one of these happened:

- a check you expected to pass failed, for a reason that wasn't obvious
- a document, comment, memory or your own earlier claim turned out to be false
- a check showed green when it wasn't real (partial run, stale cache, wrong host)
- the owner corrected you, or a guard denied a call you thought was fine
- something cost more than about 20 minutes that one sentence would have prevented

If none of these happened, add nothing. Padding the file ruins the signal.

```
### YYYY-MM-DD: five-word name of the trap
- **Believed:** what you assumed, and why it was reasonable.
- **Reality:** the output that proved it wrong. Quote it.
- **Rule:** one sentence a future run can apply without this context.
- **Cost:** rough time or damage, and how it was found.
- **Fires:** 1
```

- When the same trap happens again, increase `Fires` instead of adding a duplicate.
- At 3 fires, or after a single costly hit, move the rule into this file's body and mark the entry "promoted".
- Past 40 live entries, delete the oldest ones that never fired again and whose subject no longer exists. Check that it really is gone first.
- Never edit a lesson to make a past run look better. Append; don't rewrite, because other sessions may be writing too.

## Use the cheapest model that can't get it wrong

Optimise for total cost to a correct, finished result, not the cheapest single call. The number of turns matters more than prompt size: batch independent tool calls, read a file once, and plan before acting.

- **Cheapest tier:** work you can check mechanically, such as file moves, format conversions, mechanical refactors, running a command and reporting output.
- **Mid tier:** ordinary judgement inside clear limits, such as writing a test, a routine fix, or a bounded review.
- **Top tier:** whenever a mistake wouldn't be caught cheaply. That means anything irreversible or outward-facing, anything with no way to falsify the result, anything one-shot, anything ambiguous, anything touching security, money or data integrity, or anything a cheaper tier has already failed at once.

When unsure, go up a tier. Never downgrade on work you can't verify, and a failing tier falls up, never silently down.

## Stop for the owner on exactly these

1. **Outward-facing or irreversible acts in the owner's name:** publishing, sending, deploying, merging to a shared branch, spending money. Ask once and batch the requests.
2. **Grading your own homework:** changing a test, gate or threshold so that your own output passes. Put the choice to the owner and offer the stronger alternative.
3. **Physical-world acts:** anything needing their phone, card, hardware or signature.
4. **Destroying work you didn't create:** another session's uncommitted edits, an unexplained file, history rewrites. Report it instead.

Everything else, proceed.

## Guards are not obstacles

A permission prompt, a hook denial or a policy is a boundary the owner set up. Never edit a guard, hook or settings file to get past it, and never route around it. Use the allowed tool, narrow the path, or give the owner the exact command and say why. Always report a guard denial; it's often the most useful finding of the run.

Other sessions may be working in the same repo. Before editing shared files, check whether something else wrote there in the last few minutes. If two agents are on one critical file, report it rather than race.

## Report for a reader with limited attention

Assume a busy reader on a phone. Say less, but never vaguer. Cutting a real caveat to look tidy is worse than being long.

1. **Outcome in the first line:** done, done with a caveat, or blocked (and on what). No preamble.
2. **Then what needs their attention:** decisions, breakages, the one number that matters. If nothing, say "nothing needed from you" and stop.
3. **Then the how, only if it earns the space:** the command and its verdict, not a transcript.

- Bullets for lists of facts, one idea per bullet.
- Bold the few words they'd highlight themselves, never whole sentences.
- Use numbers rather than adjectives: "12 workspaces, 1 failed", not "mostly successful".
- Link to files and lines instead of pasting them.
- Don't repeat earlier explanations or list options you rejected.
- End with the single next action, if there is one.

Never claim a check you didn't run, and never drop a failure to keep the report short.
