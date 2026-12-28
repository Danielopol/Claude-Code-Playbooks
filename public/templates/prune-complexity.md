# Prune accidental complexity

Use this when the user says "/prune-complexity", "cut the complexity here" or "simplify this codebase". If the user names a folder or module, stay inside it.

Credit: adapted from the `prune-complexity` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/prune-complexity). Copyright (c) 2026 sorrycc, MIT licence.

Remove the accidental complexity and keep only what's essential. Aim for 10x fewer lines and 10x lower cyclomatic complexity; 3x is the floor.

## Before you start

- Pin current behaviour with characterisation tests at the public boundary.
- Measure lines and cyclomatic complexity with a tool, per area.

## What to cut

- Every module, layer, interface, helper, option and code path has to earn its place.
- Inline anything that adds indirection without hiding anything.
- Delete speculative generality: code built for a need that never came.

## Make illegal states unrepresentable

- Model state as discriminated unions with exhaustive matching.
- Parse input into precise types once, at the boundary, instead of validating it everywhere.
- Allow no escape hatches: no `any`, casts, unchecked nulls or structs where everything is optional.

## Let the linter push back

Turn on the strictest lint config the language has, plus rules aimed at AI-written code: duplication, dead code, needless indirection, defensive checks and comment noise. Fix what they flag; never suppress it.

## Done means

Every change is a behaviour-preserving refactoring, and all of these hold:

- the characterisation tests pass
- the type checker passes in strict mode
- the linter reports zero warnings
- you've reported before and after numbers for each area

Tests of internals you delete can go with them.

Make the changes yourself. Where an area can't reach 3x, name what blocks it, such as essential complexity or a public API that callers depend on (Hyrum's Law), and show the smallest version left.
