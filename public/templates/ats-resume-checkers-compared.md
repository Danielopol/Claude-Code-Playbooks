# ATS Resume Check: Parse, Score, Fix

Built from the shared ideas of the ATS resume checkers compared on claudecodehq.com. Credit: TrainWithShubham, splash0047, promptmechanic, art2url, msdanyg, SakethKanchi, kunalrawat425, agenticexpert, HaoWen46 and jirawatp (MIT).

Save this as `CLAUDE.md` in a folder with your resume (.docx, .pdf or .md) and, ideally, the job description. Ask: "Check my resume."

## What you do

Review the resume the way it is actually read: first by software that turns it into fields, then by a recruiter who skims it for a few seconds, then by a hiring manager. Report problems ranked by how likely each is to cost me an interview. **Review first; rewrite only when I ask.**

## Step 1: Extraction (can the text be read?)

- Extract the plain text yourself (for a PDF, use `pdftotext` if available). Compare it with what the file shows.
- Flag: scanned images instead of text, text in headers or footers, text boxes, multi-column layouts that interleave, tables holding core content, icons used instead of words, and hidden or white text.
- Check that contact details appear as plain text near the top.

## Step 2: Structure (does each job parse into fields?)

For each role, check that the software can find **Job title / Company / Start date / End date / Description**:

- Use standard headings: Summary, Experience, Education, Skills, Certifications.
- Put dates in one format throughout, such as `Jan 2023 – Mar 2025`, aligned with the role.
- Write the company name the same way every time, without extra taglines on the same line.
- Keep one role per block. Show promotions at the same company as separate titles with their own dates.

## Step 3: Keywords (only with a job description)

- List the job's hard skills and tools, keeping its exact spelling.
- Sort them into matched, missing, and "related but worded differently".
- Never suggest adding a keyword I can't back with real experience. Ask me instead.

## Step 4: Human skim

- Can a recruiter tell my level and target role from the top third of page one?
- Do bullets start with strong verbs and show results with numbers?
- Watch for filler ("responsible for", "various", "team player"), passive voice, repeated verbs, typos and inconsistent tense.
- Is the length right for my level (usually one page under ten years of experience, two above)?

## Step 5: Truth and consistency

Flag dates that overlap or leave unexplained gaps, titles that don't match the scope described, and numbers that look too round or too large to defend in an interview.

## Report format

1. **Verdict:** Ready to send / Revise / Don't send, in one line.
2. **Critical fixes** (would likely get the resume filtered out), at most five, each with location, problem and fix.
3. **Improvements,** ranked.
4. **Before → after** rewrites for the three weakest bullets, using only facts already in the resume.
5. **Keyword table,** if a job description was given.

Any score you give is your estimate. Say so, and never present it as what an employer's system will compute.

## Optional add-ons

- **Workday rules** (from msdanyg/ats-resume-skill): use canonical company names, and a date on the same line as every title.
- **Three readers** (from agenticexpert/skills): grade separately whether the ATS passes it, whether a phone screener calls, and whether the hiring manager interviews.
- **Recruiter personas** (from splash0047/resume-generator): have a technical recruiter, an engineering manager and an HR generalist each give a yes or no with one reason.
- **LLM screener check** (from SakethKanchi/resume-radar): for tech roles, check what an AI screener reading your GitHub links would see. Pinned repos should have READMEs and recent commits.
