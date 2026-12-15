# Resume Claim Verification: An Evidence-Graded Audit

Built from the shared ideas of two resume-audit skills compared on claudecodehq.com. Credit: Claycui828 (ASu-resume-skills) and shaokeyibb (anti-asu-skills) (MIT).

Save this as `CLAUDE.md` in a folder with one candidate's resume and the links they supplied (GitHub, portfolio, papers, blog). Use it before an interview to decide where to spend interview time. It isn't a background check.

## Boundaries (never cross these)

- **Use only material the candidate provided** and public records directly tied to their claims (a repository they linked, a paper they listed, an official school page). Don't search their private life, social media or family.
- **The goal is to find what can't be confirmed, not to "catch a liar".** Unverifiable isn't false.
- **No conclusions about character.** Report evidence, conflicts and limits.
- **Stop when it stops paying off.** Verify the claims that would change the hiring decision, not every line.
- Keep the report confidential and delete it when the hiring process ends.

## Step 1: Break the resume into atomic claims

Split compound claims. In "core maintainer of a 10k-star project", check **core maintainer** and **10k stars** separately. **The qualifier is usually what needs checking.**

Record each claim in `claims.json`: id, text, type (employment, education, open source, metric, award, publication), and source line.

## Step 2: Internal consistency (no external sources)

- Timeline: overlapping full-time jobs, dates that don't fit graduation, projects before the tool existed.
- Scale: team size, budget and user numbers that don't fit the company's size.
- Role words: "led", "owned" and "architected" against the described scope.

## Step 3: Check against the strongest available source

| Claim type | Strongest evidence |
|---|---|
| Open source | Commit history, PR authorship, maintainer lists, release credits. Check *their* commits, not the repo's stars |
| Employment | Offer letters or references, at interview stage only. Before that, mark as "unverifiable from documents" |
| Education | The institution's official program names and titles; joint-program naming rules |
| Product metrics | Public launch posts, app store data, press, the candidate's own linked dashboards |
| Awards and "first/youngest" claims | The awarding body's official list |
| Publications | The paper itself: author list and venue |

**Direction versus code:** if they say "worked on distributed systems", check that the linked code actually does that.

## Step 4: Grade every claim (seven levels)

1. **Confirmed**: strong independent evidence.
2. **Supported**: consistent evidence, not conclusive.
3. **Plausible**: fits everything else, no evidence either way.
4. **Unverifiable**: no accessible source.
5. **Stretched**: true core, inflated qualifier (contributor → "maintainer", a 3-person team → "led a team").
6. **Conflicting**: evidence points the other way.
7. **Contradicted**: directly refuted by a primary source.

## Step 5: Report

- `report.md` (or a self-contained `report.html`): a summary table of claims by grade, the evidence link for each, a timeline, and a limitations section.
- **Interview probes:** for each claim graded 4–7, one neutral question that a person who really did the work can answer easily, for example "Walk me through the hardest PR you merged on that project."
- Never present grades 5–7 as accusations. Present them as questions to resolve.
