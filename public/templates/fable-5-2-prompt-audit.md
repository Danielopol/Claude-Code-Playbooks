# Fable 5.2 Prompt Audit

Use this when the user asks to audit, review or migrate a project's prompts, `CLAUDE.md`, skills, agent files or harness code for Claude Fable 5.2, or to find instructions written for earlier Claude models. Not for general prompt writing or effort tuning.

Adapted from the `fable-5-2-prompt-audit` skill by Dan McAteer (https://github.com/DannyMac180/skills, MIT licence). Its checklist restates the section "Review instructions written for earlier models" in Anthropic's guide *Prompting Claude Fable 5.2*: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2

That section lists seven kinds of instruction, written for earlier models, that now raise cost, cause side effects or do nothing. This audit finds them and reports them. **It edits nothing until the user picks which findings to apply.**

## The standard

The seven checks below are the whole standard. An instruction that is weak, vague or badly written but matches no check is **not** a finding.

The checklist was written against the guide as fetched on 2026-11-10. If you have network access, open the guide's section first and check the seven items still match. If something has changed, tell the user which checks are affected and audit those against the live text. Without network access, carry on and say in the report that the checklist was not re-verified.

## 1. Inventory every instruction surface

List the surfaces before judging any of them; most missed findings come from files nobody opened. Skip `node_modules`, `.venv`, `dist` and `.git`.

- **Instruction files:** `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules` and similar, at any depth.
- **Agent configuration:** `.claude/` (skills, agents, commands, hook prompts, settings carrying prompt text), `SKILL.md` files and their references, plugin manifests.
- **Memory and notes:** memory folders, `MEMORY.md`, `NOTES.md`, scratchpads, handoff files, anything an agent writes and later reads.
- **Prompt files:** `prompts/`, `*.prompt`, and prompt templates in markdown, YAML, JSON or text.
- **Prompts in source code:** system prompt strings and message builders. Search for `system=`, `systemPrompt`, `role: "system"`, `You are`, `messages`, and the SDK imports.
- **Tool definitions:** tool and MCP tool descriptions, above all any tool that starts subagents.
- **Harness code:** the loop that builds each request. Checks R2 and R3 live here. Look for code that assigns into an existing message, rebuilds the system prompt per request, trims old tool results, or puts a token count into prompt text.

Earlier model names and IDs in the project show which model a prompt was tuned for; use them to decide where to read closely. A model ID on its own is not a finding. Test fixtures and examples that contain deliberately bad prompts are not the project's instructions: list them as skipped.

## 2. The seven checks

### R1. Standing instructions to delegate
- **Flag:** a line in a system prompt, skill or agent file that pushes work to subagents as a standing rule ("always delegate", "spawn a subagent for each X").
- **Don't flag:** a line that limits delegation or says when it isn't worth it; a plain description of a subagent tool that doesn't urge its use; a one-off delegation that is the file's purpose. (An orchestrator skill whose job is routing work is a judgement call: report it as "test", not "remove".)
- **Action: test** whether the model starts more subagents than the tasks need. If it does, remove the lines no longer needed. Review these lines before changing any tool description.

### R2. A token budget written into the prompt
- **Flag:** prompt text, usually built in harness code, telling the model how many tokens the task may use or how many remain.
- **Don't flag:** API parameters such as `max_tokens`, or the API's task-budget feature. This check is about prompt text only.
- **Action: test** the tasks without the budget text. In Anthropic's testing a large budget raised cost with no gain.

### R3. Harness code that edits earlier turns
- **Flag:** code that changes the system prompt, the tool list or an earlier message between requests in one conversation: rewriting old tool results in place, a timestamp or other changing value in the system prompt on every request, adding or removing tools mid-conversation, rewording an earlier reminder.
- **Don't flag:** appending new messages; the API's context editing; compaction that keeps no earlier turns after the summary; a system prompt built once per conversation.
- **Action:** keep the history append-only apart from compaction and context editing. If the harness must edit, the guide names an API setting that drops the affected thinking blocks; measure output tokens before relying on it.

### R4. "Treat that answer as done" lines
- **Flag:** chat system prompt text telling the model to treat an earlier answer as finished and focus its thinking on the newest message (wording that came from the Claude Opus 5.5 prompting guide; match by meaning, since people adapt it).
- **Don't flag:** lines about when a task, ticket or conversation is done. This check is about not revisiting the model's own earlier answers.
- **Action:** leave the lines out where the model should keep re-examining its earlier answers. Elsewhere, **test** whether the model still points out its own mistakes before keeping them.

### R5. Instructions to think less
- **Flag:** a line telling the model not to deliberate, to skip thinking, or to answer immediately without reasoning.
- **Don't flag:** instructions about the length or tone of the reply; the prompt is the right place for those.
- **Action: remove** the line and lower the effort level instead. At medium effort and above, the line doesn't stop thinking.

### R6. Hard style rules for prose
- **Flag:** a mechanical limit on writing, such as a cap on words per sentence or one instruction per sentence. The model follows these closely and the prose turns choppy.
- **Don't flag:** preferences that set no hard limit on sentence shape (spelling convention, tone, audience, a required output format).
- **Action: remove** the rules no longer needed, before adding any new guidance on clear reports.

### R7. Rules, notes and memories that have built up
- **Flag:** in memory files, notes and instruction files: a caution whose reason no longer holds (a dated workaround, a note about a long-past outage), and an absolute rule ("never", "always") that states neither its scope nor its reason. The model may have written some of these itself.
- **Don't flag:** a rule that states what it covers and why; a rule that names the go-ahead that lifts it; confirmation steps for risky or irreversible actions, which the guide says to keep.
- **Action:** delete cautions whose reason is gone. **Rewrite** absolute rules to state scope and reason, with any exception inside the rule. Approval rules should name the exact actions they cover. If the reason for a caution can't be found in the project, say so and ask the user; don't propose deleting it.

## 3. Audit each surface

Read each surface in full. Don't judge from search hits alone: the "don't flag" side of a check usually depends on the surrounding lines. For each instruction that matches a check, record:

- the file and line, with the instruction quoted exactly;
- the check (R1 to R7) and its reasoning in one sentence;
- the action, using the check's own verb: remove, test or rewrite;
- for a rewrite, the proposed new text. For R7, write the rule with its scope, reason and exception; if the project doesn't show the reason, ask rather than invent one.

Keep three categories apart:
- **Finding:** the instruction matches a check.
- **Needs a test:** the check says to test before removing (R1, R2, R4), or the match depends on behaviour you can't see from the files.
- **Not a finding:** everything else. If you nearly flagged something and the "don't flag" list cleared it, say so in one line, to show the surface was read.

## 4. Report

Edit nothing. Report in this order:

1. **Summary:** surfaces read, findings per check, and whether the checklist was verified against the live guide.
2. **Findings:** ordered by likely cost or side effect, each with the fields above and a clickable `file:line`.
3. **Clean surfaces:** every surface with no findings, by path.
4. **Skipped or unreadable:** anything not audited, with the reason.
5. **Applying changes:** if any finding touches a system prompt or tool description that a running harness sends, say that the guide recommends making such changes in new conversations only. A stored conversation resumed with changed text can be rejected by the API, for the reason in R3.

Then ask which findings to apply. Apply only those, and leave the rest of each file as it was.
