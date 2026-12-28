# Writing-Style Prose Rendering Workflow (Prosode MCP)

Separate reasoning and fact gathering from prose rendering. Claude Code researches files, verifies numbers, and builds a choppy factual outline. A personal pre-RLHF writing-style LoRA served over Prosode MCP renders the final human-facing text in the user's real style.

## Prerequisites

Connect the Prosode MCP server before running this workflow:

```bash
claude mcp add --transport http prosode https://prosode.dev/v1/mcp
```

For local self-hosting (MIT, 24GB+ CUDA GPU), follow the local CLI and stdio MCP setup in `https://github.com/jordan-gibbs/prosode` instead of the hosted endpoint.

## Division of Labor

- **Claude Code owns reasoning and facts:** inspect the codebase, git log, metrics, docs, and ticket context; decide the structure and exact claims to include; verify all numbers, names, and URLs.
- **Prosode MCP owns final prose:** render human-facing emails, Slack replies, PR reviews, launch notes, social posts, and essays through the user's trained style adapter so sentence rhythm and phrasing match the user's real writing.
- **Never rewrite Prosode output with Claude's default prose.** Rewriting sentences with a frontier chat model re-introduces RLHF phrasing patterns. Always make edits through `revise_in_voice`.

## Step 1: Check Available Style Adapters

Before drafting or training, call read-only workspace tools:

1. Call `list_voices` to see ready style adapters and their channel slugs.
2. Call `get_account_status` if you need to check free-training availability or credits.
3. If no adapter exists for the requested channel yet, ask the user for 30 to 150 real human-written samples from that single format (minimum 20 clean samples), run `preview_cleanroom` once, then call `train_voice` and poll `get_voice_status` every 20 to 30 seconds until `status` is `"ready"`. Keep formats strictly separate (do not mix short replies with long essays or formal emails).

## Step 2: Load the Channel Playbook

Before drafting any message, load the target adapter's playbook:

- Call `get_voice_playbook(model=<slug>)` to inspect the author's post anatomy, recurring structure, custom rules, and recommended inference parameters.
- Follow the playbook's section order and hard taboos when organizing your factual bullets.

## Step 3: Draft with the 5 Pre-RLHF Guardrails

When calling `draft_in_voice`, follow all five rules:

1. **Pass choppy 5 to 12 word factual bullets in `notes`.** Never paste pre-written polished full sentences into `notes`, because full sentences cause verbatim echoing. Reserve `source_text` only for explicit 1-to-1 rephrasing of an existing draft.
2. **Name an explicit subject on every bullet.** Start or tag each bullet with `I`, `we`, `you`, `@handle`, or the exact person/company name so a pre-RLHF base model never flips point of view.
3. **Define unfamiliar names and jargon in `glossary`.** Base weights do not know private project names or post-cutoff products. Pass short definitions such as `{"AcmeDB": "our internal Postgres proxy"}`.
4. **Keep channel formats separate.** Match the adapter to the exact channel requested (Slack update, cold reply, changelog post, or essay).
5. **Request `return_candidates: 2` (or `4` for non-English) and inspect faithfulness before showing the user.** Check `faithfulness.issues` and `dropped_bullets`. If candidate 1 drops a fact or drifts, pick a clean alternate candidate or patch it via `revise_in_voice` before presenting the draft.

If the endpoint returns `warming: true`, wait 15 seconds and retry until the inference worker finishes cold start.

## Step 4: Revise Without Rewriting

When the user asks for changes to a rendered draft, use `revise_in_voice` instead of editing with Claude's own prose:

- **1 to 4 word fix (typo, number, pronoun, punctuation):** `revise_in_voice(mode="atomic", replacements=[{"find": "...", "replace": "..."}])`
- **Remove an unwanted sentence:** `revise_in_voice(mode="delete_sentences", delete_sentence_indices=[...])`
- **Re-roll one paragraph or span:** `revise_in_voice(mode="reroll_span", paragraph_index=..., replacement_facts=[...])` with only the positive facts that belong in that span. Do not pass chat-style meta-instructions such as "make it punchier" or "remove the second point".
- **Multi-paragraph factual change:** `revise_in_voice(mode="reroll_full", ...)` with updated `notes`.

## Step 5: Capture Approved Edits and Rules

When the user edits or approves a final draft:

- Call `save_voice_edit(original_draft=..., edited_text=..., playbook_rule=...)` so approved text edits queue at 2x weight for the next `retrain_voice` pass and durable structural rules persist in the channel playbook.
- Update standalone structural rules anytime via `update_voice_playbook`.

## Safety and Scope

- Prosode only drafts text and manages style adapters; it never sends emails or publishes posts externally.
- Review every rendered draft for factual accuracy before posting or sending.
- Do not send API keys, credentials, or confidential customer records in `notes` when using the hosted endpoint; use the self-hosted local GPU server for sensitive corpora.
