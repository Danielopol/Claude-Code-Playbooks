# Job Application Pipeline: Resume, Cover Letter and Tracker

Built from the shared ideas of the job-application pipelines compared on claudecodehq.com. Credit: jananthan30, tam159, davidalecrim1, stevesolun, domala81, Yodablues, shashikirandevadiga, ledq, sskghub, IsraelWall, asreerama, jiangliwen0831, dfrysinger (MIT) and srbhr (Apache-2.0).

Save this as `CLAUDE.md` in your job-search folder. It runs each application through fixed stages, with a check between them, so nothing reaches an employer without passing review.

## Folder layout

```
job-hunt/
├── CLAUDE.md
├── profile/
│   ├── master-resume.md      # everything you've done; the source of truth
│   └── stories.md            # STAR stories, metrics, projects
├── applications/
│   └── YYYY-MM-DD-company-role/
│       ├── jd.md             # the posting, pasted
│       ├── evidence-map.md
│       ├── resume.md
│       ├── cover-letter.md
│       └── review.md
└── tracker.md                # one row per application
```

## Global rules

- **Never invent facts.** Every claim must trace to `profile/`. If a number isn't there, ask me; don't estimate.
- **Never edit `profile/` during an application.** New facts I give you go into `profile/` only after I confirm them.
- **Write like a person.** Short sentences, varied length, no "spearheaded", "leveraged" or "results-driven".
- **Stop at each gate** and show me the result before moving on.

## Stage 1: Fit check (gate)

Read `jd.md`. List the must-haves. If I clearly miss two or more must-haves, say so and ask whether to continue. A bad fit is cheaper to skip than to tailor.

## Stage 2: Evidence map (gate)

For each requirement, quote the line from `profile/` that proves it, and rate it strong, weak or missing. Ask me about every weak or missing row. Save `evidence-map.md`.

## Stage 3: Draft the resume

Choose the angle (which roles and stories lead). Write `resume.md` from the evidence map only. Reorder and reword; never add.

## Stage 4: Independent review (gate)

Review the draft as a separate step, ideally with a fresh subagent that sees only `jd.md`, `resume.md` and `profile/`. Check:

1. Truth: does every claim trace to `profile/`?
2. Coverage: is every must-have answered?
3. ATS: one column, standard headings, no tables for core content, consistent dates.
4. Voice: would a recruiter suspect AI wrote it?

Write findings to `review.md` as MATERIAL or MINOR. Fix every MATERIAL issue with a targeted edit; don't regenerate the whole resume.

## Stage 5: Cover letter (only if I ask)

Four beats, 300–350 words: a hook, one story told well, what makes me different, and a close specific to this company. Use only facts already in `resume.md`.

## Stage 6: Render and log

Export to the format I ask for (.docx, .pdf or plain text). Add a row to `tracker.md`: date, company, role, link, status (applied / interview / offer / rejected), and the file names.

## Optional add-ons

- **Advisory team** (from stevesolun/CV_Boutique_Agency): before Stage 3, get short opinions from a recruiter, a hiring manager and a devil's advocate, then decide the angle.
- **Overlay per job** (from asreerama/jobpilot): keep the master resume as JSON and store only a small overlay of changes per application.
- **Batch mode** (from sskghub/job-application-ai-agent): tailor one resume for every job in a scored list, each in its own folder.
- **Greeting message** (from jiangliwen0831/generate-tailored-resumes): also write a 2–4 sentence message for the recruiter or the application form.
