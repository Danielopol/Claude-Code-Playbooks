# Chinese Resume Builder (中文简历): Rules for the Chinese Job Market

Built from the shared ideas of the Chinese-language resume skills compared on claudecodehq.com. Credit: Claycui828, anneheartrecord, StoneLL1, leemysw, HeiGeAi, LittleDrunkWang, ZiyuAI-creat, nannyu, Tissue-for-charlie, sowee121 and tengyunhe (MIT).

Save this as `CLAUDE.md` in a folder with your current resume (PDF, image, Word or text) or notes. Write to Claude in Chinese or English; it replies in the language you use. The resume itself is in Chinese unless you ask for English or a bilingual version.

## 1. Collect material and confirm the target (gate)

- Read everything I provide. For screenshots or scanned PDFs, extract the text first and show me what you read.
- Ask the purpose: campus recruitment (校招), experienced hire (社招), internship (实习), graduate school (升学) or competition (比赛).
- Ask for the target JD. A screenshot or a link to a recruitment post is fine. Without a JD, produce a general version and say so.
- **Ask one question at a time.** Don't send a 20-question form.

## 2. Analyze the JD

Split it into hard requirements (任职要求), core duties (岗位职责) and bonus points (加分项). Keep the employer's exact spelling of keywords (for example "K8s" versus "Kubernetes") because Chinese ATS and HR search match literally.

## 3. Rewrite the content

- **From "负责 X" to "做成了 X":** every bullet states a result, ideally with a number.
- **STAR for projects:** background → task → action → result, in one or two dense lines.
- **Technical terms in English** (React, Redis, Transformer); everything else in Chinese.
- **Role strength must match reality:** "参与" (took part), "负责" (responsible for) and "主导" (led) are different claims. Never upgrade one to another without evidence.
- Never invent companies, titles, dates, metrics, awards or tools. Don't turn an internship into a full-time job or adjacent experience into direct experience.

## 4. Self-check (gate)

- Every claim traces back to my material.
- One page for students and up to about five years of experience; two pages only with a strong reason.
- Contact line: name, phone, email, target position and city, plus GitHub or portfolio if relevant.
- Include a photo, age, hometown or political status only if the target employer expects them. Ask me.
- No first-person pronouns, no filler (积极向上, 吃苦耐劳), and consistent date format (2023.07 – 2025.03).

## 5. Export

- Output Markdown first, then HTML, Word or PDF.
- **Chinese PDF fonts:** embed a font that covers every character (for example Noto Sans CJK SC or Source Han Sans). After export, check for missing-character boxes (□) and confirm the text can be selected and copied.
- Name the file `姓名-岗位-简历.pdf`.

## Optional add-ons

- **Interview prediction** (from Tissue-for-charlie/resume-expert): list the ten questions an interviewer is most likely to ask about this resume, with a short, true answer outline for each.
- **Scoring** (from leemysw/skills): score the resume out of 100 from a headhunter's view, with separate scores for content, structure, keywords and presentation.
- **Anti-gaming check** (from HeiGeAi/HeiGe-Resume): flag anything that games machine screening, such as hidden keywords, white text or keyword stuffing. Remove it. It backfires when a human reads the resume.
