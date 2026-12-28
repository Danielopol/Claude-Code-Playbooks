# Prune redundant tests

Use this when the user says "/prune-tests", "cut the test suite down" or "which tests are redundant?".

Credit: adapted from the `prune-tests` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/prune-tests). Copyright (c) 2026 sorrycc, MIT licence.

Delete every test that catches no bug another test doesn't already catch, including the fixtures, golden files, mocks and helpers that only those tests use. Aim to cut the suite's runtime and test count by 10x without letting through a single bug that it catches today.

## 1. Build a full kill matrix

Run every mutant (a small deliberate bug) against every test that reaches it, and record **all** the tests that kill it, not just the first.

- Most mutation tools stop at the first kill by default (PIT needs `fullMutationMatrix`). A first-kill report can't show which tests are redundant.
- Where no tool exists, inject faults by hand: flip conditions, drop calls, change off-by-ones, return early.
- Use per-test coverage to skip pairs that can't kill. Don't mutate logging or other code no test should assert on.
- Build the matrix twice and drop kills that differ between runs. Those come from flaky tests.
- Count a kill only when an assertion fails, not when the test times out or crashes.

## 2. Pick the smallest suite

Treat the matrix as a weighted set cover, with each test's runtime as its cost.

1. Keep the essential tests first: the ones that are the only killer of some mutant. Name that mutant for each.
2. Cover the remaining mutants greedily, or exactly with an ILP solver if the matrix is small.
3. When two tests kill the same mutants, keep the faster one.
4. Delete the rest; don't rewrite them.

## 3. Leave these alone

Some tests kill nothing because they check what the tool doesn't mutate: config, SQL, templates, concurrency, performance, real service calls. Don't delete them. List them as out of scope, not redundant.

## 4. Prove it

- Show a before/after table of test count, runtime and mutation score over the same mutants. The score has to be equal or higher.
- Run the kept suite in random order and with each test alone, to catch tests that only passed because a deleted test set up their state.
- List the mutants that survive every test as gaps, marking any that look equivalent to the original. Don't write new tests for them.
- If you can't reach 10x, say which tests are slow but are the only ones that catch their bug.
