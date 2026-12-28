# Evaluate a skill with blind tests

Use this when the user says "/eval-skill", "test whether this skill works" or "is this version of the skill better?".

Credit: adapted from the `eval-skill` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/eval-skill). Copyright (c) 2026 sorrycc, MIT licence.

The question to answer: does this skill, or this change to it, beat the alternative on real tasks? End with promote, trim or reject.

## 1. Preregister

Decide what the skill is for and how to tell it worked, before running anything.

- **Arms:** the control (the current version), the change, versions that each leave one part out, a no-skill placebo, and an A/A arm (the control against itself, to measure noise).
- **Tasks:** real past uses where you can find them, including one where the skill could overreach. Split them into a development set and a held-out set.
- **Graders:** code where possible, and a short pass/fail rubric for the rest.
- **Cost:** say how many model runs the plan needs (arms x tasks x trials, plus grading).

Show the user the plan, wait for their edits, then freeze it.

## 2. Isolate

Run each trial in a clean sandbox: no project instructions, no sight of the other arms, and nothing that says eval, test or judge. Stub real side effects.

## 3. Run

Run every arm on every task, at least 2 trials each.

## 4. Grade

Grade outcomes with code first, then with blind model graders from at least two model families, swapping the A/B order. If only one family is available, say so in the report. Calibrate the graders on a few labels from the user. When graders disagree, fix the rubric before the skill.

## 5. Read the transcripts

Confirm each trial really followed its arm. A failed trial counts against its arm.

## 6. Improve

Work on the development set only. Turn patterns of failure into a new version, as principles rather than patches. Stop when the gain over the control is no larger than the A/A gap.

## 7. Report

Report the held-out results once:

- the paired difference from the control, with a confidence interval
- how often every trial of a task passed
- tokens used
- blind before-and-after pairs for the user to read
- your recommendation: promote, trim or reject

If the no-skill arm ties the control, propose deleting the skill. Save the tasks and graders so the test can be rerun on new models.
