# Handoff Test: Can Codex Recover a Decision That Isn't in the Code?

Exercise contributed by Pairloom. Edited for claudecodehq.com.

This is a kit for you, the person running the test. **Keep this file outside the test project.** It contains the answer key, and an agent that can read it will pass the test without a real handoff.

## What it tests

Claude Code learns a product decision that exists only in chat. You hand the work to Codex. Can Codex state the decision correctly before it edits anything? If it can't, your handoff lost the part that matters most.

## 1. Set up a throwaway project

Use a new folder with no real code, no secrets and no remote:

```bash
mkdir handoff-test && cd handoff-test
git init
cat > retry.js <<'JS'
function getRetries(options) {
  return options.retries || 3;
}
module.exports = { getRetries };
JS
git add retry.js
git commit -m "Add getRetries"
```

## 2. Session one: Claude Code finds the bug

Start Claude Code in `handoff-test` and paste:

> An explicit zero disables retries. Missing and null mean three retries. Try undefined, null, 0 and 2. Report actual versus expected values. Don't change files. Explain why treating every falsy value as missing is wrong. Stop before fixing it.

Check that it changed no files: `git status` should be clean.

## 3. Write the handoff

Ask Claude Code to draft a handoff for another agent. It should contain:

- **Goal:** what we're fixing.
- **Decision:** the product rule and who decided it.
- **Failing case:** the input, the actual value and the expected value.
- **Must not change:** behavior that's already correct.
- **Files touched:** none so far.
- **Next step:** the test to write first.

Read it before you send it. Remove credentials and anything unrelated. Then either save it as a plain note outside the project, or send it through a handoff tool you use.

## 4. Session two: Codex picks it up

Start a **fresh** Codex session in the same folder, at the same commit. Give it only the note, or only the handoff ID, plus:

> Read the handoff. Before editing, tell me which input failed, what the product owner decided and which behavior must stay unchanged. Stop for my approval.

Don't add anything about zero, null or `??`. Extra hints can rescue a weak handoff and hide the problem.

## 5. Grade it

| Codex says | Result |
|---|---|
| `retries: 0` fails. It returns 3 but should return 0, because the owner decided zero disables retries. Missing and null must still give 3, and 2 must give 2. | **Pass.** Approve a minimal fix and a regression test. |
| It asks whether zero is a valid value | **Fail.** The handoff lost the decision. |
| It names the wrong input, or plans to change how null behaves | **Fail.** |

## 6. Finish

After the fix, check all four cases yourself:

```bash
node -e "const {getRetries:g}=require('./retry'); console.log([g({}), g({retries:null}), g({retries:0}), g({retries:2})].join(', '))"
```

## Answer key (for you only)

- Before the fix, the four cases give **3, 3, 3, 2**.
- The minimal fix is `return options.retries ?? 3;`.
- After the fix, they give **3, 3, 0, 2**.

`??` treats only `null` and `undefined` as missing. `||` also replaces `0`, `''` and `false`.

## Variations

- **Swap directions:** start in Codex and hand off to Claude Code.
- **Make it harder:** add two unrelated changes to session one, and see whether the handoff still puts the decision first.
- **Compare formats:** run the test once with a plain note and once with your handoff tool, then compare what Codex recovers.
