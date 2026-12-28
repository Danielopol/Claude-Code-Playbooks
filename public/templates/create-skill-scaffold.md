# Create a Claude Code skill

Use this when the user says "/create-skill", "make this a skill" or "scaffold a skill for ...".

Credit: adapted from the `create-skill` skill by sorrycc (https://github.com/sorrycc/skills/tree/main/skills/create-skill). Copyright (c) 2026 sorrycc, MIT licence.

**Propose first.** Show the complete `SKILL.md` draft and the exact save path. Create the folder and write files only after the user confirms. If the skill's intent, name or scope is unclear, ask before drafting.

## 1. Where to save it

| Scope | Path |
|---|---|
| Project (default) | `./.claude/skills/<skill-name>/SKILL.md` |
| Personal, when the user says "global" | `~/.claude/skills/<skill-name>/SKILL.md` |

The command normally comes from the directory name: `my-skill/` gives `/my-skill`. When the same name exists in both places, the personal one runs, not the project one.

## 2. Which type of skill it is

- **Reference skill** (conventions, domain knowledge, style guides): used alongside the conversation. Leave it so Claude can load it by itself.
- **Task skill** (deploy, commit, code generation, multi-step actions): add `disable-model-invocation: true`, so it only runs as `/name`. This matters most for anything with side effects.

## 3. What to gather

Use what the user already gave you and ask for the rest: the name, the description, the instructions, and any optional frontmatter the skill really needs.

**The description decides whether Claude loads the skill by itself.** Put in what it does, when to use it, and the words a user would naturally type, with the main use case first. `description` and `when_to_use` are joined and cut at 1,536 characters in the skill listing. If there are many trigger phrases, move them to `when_to_use`.

## 4. The file

Only `description` is recommended; every other field is optional.

```yaml
---
name: <skill-name>
description: <what it does + when to use it + the words a user would say>
# disable-model-invocation: true   # task skills: run only as /command
# argument-hint: '<args>'          # autocomplete hint
# allowed-tools: Bash(git commit *) # pre-approve only the tools it needs
# paths: ["**/*.ts"]               # activate only when matching files are touched
# user-invocable: false            # background knowledge, hidden from the / menu
---
```

Other fields:

| Field | Purpose |
|---|---|
| `when_to_use` | Trigger phrases and example requests |
| `arguments` | Named positional arguments, used as `$name` in the body |
| `disallowed-tools` | Tools blocked while the skill is active |
| `model`, `effort` | Model or effort level for the turn |
| `context: fork` | Run the skill in a subagent |
| `agent` | Subagent type to use with `context: fork` |
| `hooks` | Hooks tied to the skill |
| `shell` | `bash` or `powershell` for injected commands |

Values you can use in the body: `$ARGUMENTS` (everything passed), `$0`, `$1` (by position, starting at 0), and `${CLAUDE_SKILL_DIR}` (the skill's own folder).

Check https://code.claude.com/docs/en/skills when a field matters, because the list changes.

## 5. Keep the body lean

- Say what to do, not why.
- The body stays in context after it loads, so write standing instructions, not one-off steps.
- Keep it under about 500 lines. Move long references, examples and scripts into files next to `SKILL.md`, and say what each one holds and when to read it.
- Refer to bundled scripts through `${CLAUDE_SKILL_DIR}`, never a hardcoded path.
- Never put secrets in a skill file.

## 6. Test it

Suggest two tests: the natural phrasing (does it load by itself?) and `/skill-name` (does it run?). Loading isn't the same as doing the right thing, so also compare a fresh session with the skill against one without it on the same prompt.
