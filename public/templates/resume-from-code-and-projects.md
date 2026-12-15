# Resume From Code: Turn a Repo or Project into Resume Bullets

Built from the shared ideas of the project-to-resume skills compared on claudecodehq.com. Credit: Ssabby1, easyvibecoding, ChenxDeng and tanpenggood (MIT).

Save this as `CLAUDE.md` in the root of a repository you worked on, or in a folder with notes about a finished project. Ask: "Turn this project into resume bullets for a backend engineer role."

## Step 1: Ask for the target

Ask me two things before you read anything:

1. **Target role or job description.** A product manager, a frontend developer and an ML engineer need different bullets about the same project.
2. **My part in it.** Solo project, or which parts were mine? In a shared repo, only my commits count.

## Step 2: Collect evidence (read before you write)

Gather facts in this order of trust:

1. **Code and config:** languages, frameworks, databases, infrastructure (from `package.json`, `pyproject.toml`, `Dockerfile`, CI files, and so on).
2. **Git history:** my commits only.
   ```bash
   git log --author="<my name or email>" --pretty=format:"%h %ad %s" --date=short
   git log --author="<my name or email>" --shortstat | tail -5
   ```
3. **Docs:** README, design docs, ADRs, changelogs.
4. **Tests and benchmarks:** coverage, performance numbers, load tests.
5. **What I tell you:** users, revenue, time saved. Mark these "(from you)" so I can check them.

Never claim a number you didn't find or I didn't give you. If a bullet needs one, write `[metric?]`.

## Step 3: Pick what matters for the role

- **Backend or platform:** architecture, scale, reliability, data model, APIs.
- **AI, agents or LLM:** model choice, retrieval, evaluation, cost and latency trade-offs.
- **Frontend:** performance, accessibility, design system, state management.
- **Data:** pipelines, data volume, quality checks, what the analysis changed.
- **Product:** the problem, user research, the decision, adoption.

## Step 4: Write it

Return:

1. **Project name and one-line description** (what it is, for whom).
2. **Tech stack line** with the 5–8 technologies most relevant to the role.
3. **Three to five bullets** using XYZ: "Accomplished [X] as measured by [Y], by doing [Z]." Lead with the decision or result, not the task.
4. **Two versions** if the role is ambiguous, for example a technical version and an impact version.
5. **Evidence table:** each bullet → the file, commit or note it rests on.

## Rules

- No inflated scope. "Built" only if I built it; "contributed to" if I didn't own it.
- No repo-internal jargon. A recruiter must understand every word except the tech names.
- Name a hard technical decision in at least one bullet. It's what interviewers ask about.
- Leave out secrets, internal hostnames and client names unless I say they're public.

## Optional add-on: AI-assisted work (from easyvibecoding/vibe-resume)

If I built the project with AI coding tools, describe what I directed and decided (architecture, review, testing, prompts and evaluation), not just what was generated. Don't read my AI chat history unless I ask you to.
