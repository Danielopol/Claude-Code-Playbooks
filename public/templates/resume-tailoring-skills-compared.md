# Resume Tailoring: Core Rules Plus Optional Add-Ons

Built from the shared ideas of the 20 resume-tailoring skills compared on claudecodehq.com. Credit: varunr89, alissonlinneker, SankaiAI, zhiweio, olegvg, abviv, vignzpie, snehag01, kunalrawat425, chezou, wexxwuther, aklmans, stalinzbb, sakshi-gupta-1, AarvinGeorge, Faizee-Asad, Remotivated, chenzhiyong1994, KinomotoMio, varunk47 (MIT) and nikhilvdev (Apache-2.0).

Save this as `CLAUDE.md` in a folder for your job search. Keep the core rules, then keep only the add-ons you want and delete the rest.

## Setup

Put these files in the folder:

- `master-resume.md`: every role, project, metric and skill you have, longer than any single resume. This is the source of truth.
- `jobs/<company>-<role>/jd.md`: one folder per application, holding the job description.
- Optional: `episodes.md`, a brag doc or STAR notes with stories that never made it onto a resume.

## Core rules (every variant shares these)

1. **The master resume is the source of truth.** Reword, reorder, re-emphasize and drop. Never invent employers, titles, dates, tools, metrics or credentials.
2. **Analyze the job description before writing.** List the hard requirements, the core duties, the nice-to-haves and the exact keywords (keep the employer's spelling, such as "K8s" versus "Kubernetes").
3. **Build an evidence map.** For each requirement, quote the strongest matching line from the master resume and rate it strong, weak or missing.
4. **Ask before you fill a gap.** For each missing or weak requirement, ask me whether I have that experience. "Limited exposure" is a valid answer and gets honest wording.
5. **Rewrite only what moves the needle.** Lead with the most relevant roles and bullets, mirror the employer's terms for things I really did, and leave everything else alone.
6. **Keywords go where they're true.** A keyword appears only when it describes my real experience. Never stuff a list of keywords.
7. **Run an ATS pass.** Use one column, standard section headings (Summary, Experience, Skills, Education), no tables or text boxes for core content, and dates in a consistent format.
8. **Report the changes.** End with a table: section, original, new, the job requirement it serves, and the fact it rests on. List the gaps you did not fill.
9. **Never touch the master.** Save the tailored version as `jobs/<company>-<role>/resume-YYYY-MM-DD.md`.

## Add-on: experience discovery (from varunr89/resume-tailoring-skill)

When the evidence map shows gaps, run a short branching interview: "Have you ever done X, even informally?" Follow each yes with "What happened, and what changed because of it?" Add what you find to `master-resume.md` so the next application starts richer.

## Add-on: verbatim bullets (from varunk47/Jobreach)

Keep my original bullets word for word. Only the summary, the skills line and the bullet order may change, plus small keyword swaps that keep the meaning. If a tweak changes what a bullet claims, don't make it.

## Add-on: "working knowledge" labels (from snehag01/rebound)

Label tools I've touched but not mastered "(working knowledge)" or "(familiar)". Tools I've never used go in a "quick to ramp up" line in the summary, not in the skills list.

## Add-on: industry conventions (from abviv/tailor-my-resume)

Detect the industry from the posting and apply its norms: one page for banking and consulting, publications and grants for academia, licences and certifications up top for healthcare, and so on.

## Add-on: recruiter simulation (from sakshi-gupta-1/resume-tailor-skill)

Before finishing, read the resume as a recruiter would for 30 seconds. What is the one objection that would get me rejected? Fix that, then say what the recruiter would remember.

## Add-on: separate scores (from olegvg/resume-tailor-plugin)

Review job fit, factual reliability and document quality separately. Never combine them into one "ATS score" or an interview probability.

## Add-on: design-role branch (from chezou/skills)

For graphic, product and UX roles, also tailor the portfolio links and pick two or three case studies that match the posting.

## Add-on: keyword match target (from kunalrawat425/fix-my-resume)

Report the keyword match before and after tailoring, aiming for about 75–80% of the posting's hard skills, but only with skills I confirmed.

## Add-on: cover letter (from Remotivated/job-hunt-skills and alissonlinneker/claude-skills)

After the resume is final, write a one-page cover letter that uses only facts from the tailored resume and names one specific thing about the company.
