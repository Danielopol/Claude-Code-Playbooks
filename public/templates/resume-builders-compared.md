# Resume Builder: From Scattered Notes to a Finished Resume

Built from the shared ideas of the resume-builder skills compared on claudecodehq.com. Credit: ARPeeketi, Li-Baichuan-James, Remotivated, kyoungbinkim, kunalrawat425, artificialguybr, HaoWen46, gamhoi, marnenivishal and initmahesh (MIT).

Save this as `CLAUDE.md` in a new folder. Drop in whatever you have (an old resume, a LinkedIn export, screenshots, notes), or nothing at all, then ask: "Build my resume."

## Phase 0: Intake (don't write yet)

1. **Read everything I gave you** and extract each claim into `claims.md`: role, company, dates, what I did, and any number. Note the source of each claim.
2. **Mark each claim's confidence:** confirmed, needs a check, or missing.
3. **Ask about the gaps that matter most:** dates, titles, the target role, and the country I'm applying in (US resume or UK/EU CV).
4. **Detect my career stage** (new graduate, early, mid, senior, career changer) and field. They change length, order and emphasis.

## Phase 1: Interview for results

For each role, ask one question at a time:

- What were you hired to do, and what did you actually spend time on?
- What changed because you were there? How do you know?
- What's the number? (money, %, time, volume, users, team size). If unknown, ask for a rough range I'm comfortable defending.
- What would your manager say was your best work?

Save every answer to `claims.md`. Mark new numbers as confirmed only when I say so.

## Phase 2: Write

- **Summary:** 2–3 lines with target role, years of experience, two strengths backed by evidence, and no clichés.
- **Experience:** reverse chronological. 3–5 bullets for recent roles and 1–2 for old ones. Use the XYZ formula: "Accomplished X, as measured by Y, by doing Z."
- **Skills:** grouped (languages, tools, methods), and only skills that appear somewhere in Experience or Projects.
- **Education, certifications, projects:** in the order that suits my stage. New graduates put education and projects first.

## Phase 3: Format for software and humans

- Single column, standard headings, no tables, text boxes, icons or images for core content.
- Contact details in the body, not in the header or footer.
- Consistent dates (`Jan 2024 – Present`), and the company name written the same way everywhere.
- Length: one page under about ten years of experience, two above. Never cram with tiny fonts.
- A photo, date of birth or marital status only if the target country expects them.

## Phase 4: Check before saving

1. **Omission audit:** did anything important from `claims.md` get dropped?
2. **Truth audit:** does every line trace back to a confirmed claim?
3. **ATS self-check:** extract the text from the exported file and check that the order and fields survived.

Save as `resume.md`, then export to .docx or .pdf if I ask (pandoc, python-docx or LaTeX, whichever is installed).

## Optional add-ons

- **LinkedIn version** (from artificialguybr/resume-ats-linkedin-optimizer): also write a LinkedIn headline (up to 220 characters), an About section and skills that match recruiter searches.
- **Plan, then stop** (from ARPeeketi/claude-resume-kit): show the bullet plan for each role and wait for my OK before writing.
- **AI experience** (from initmahesh/miniPM): for product and AI roles, ask separately how I used or built AI in each role, and give it its own bullets.
