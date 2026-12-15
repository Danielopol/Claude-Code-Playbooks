# Resume Design and Export: HTML, LaTeX, Word and PDF

Built from the shared ideas of the resume design and export skills compared on claudecodehq.com. Credit: LiuMengxuan04, Li-Baichuan-James, HozaifaMoustafa, Gratia2533, snehag01, KinomotoMio, ARE404, srksourabh, adityakhadsecode, wilson534, JYL123 (MIT) and nuzzles (Apache-2.0).

Save this as `CLAUDE.md` in a folder with your finished resume text (`resume.md` or `resume.json`). This file handles only layout and export. The wording should already be final.

## Rule zero

**Don't change the facts while designing.** You may shorten a line to fit the page only if I approve the new wording. Report every text change.

## Step 1: Ask three questions

1. **Where will it be read?** Uploaded to an applicant tracking system (ATS), emailed to a person, printed, or posted as a web page?
2. **Page size and length?** A4 or US Letter; one page or two.
3. **Style?** Plain and conservative, editorial, or modern with one accent color. Include a photo only if the target country expects one.

## Step 2: Pick the pipeline

| Goal | Pipeline |
|---|---|
| Safest for ATS uploads | Word (.docx) built with `python-docx`, or pandoc from Markdown |
| Best typography | LaTeX (`pdflatex`/`xelatex`) or Typst |
| Most design control | HTML + CSS, printed to PDF with headless Chromium (Playwright) |
| A personal website | One self-contained `index.html` |

Use whatever is already installed. Check with `which pandoc pdflatex typst` or `python -c "import docx"` before suggesting installs.

## Step 3: Layout rules for every format

- **ATS version:** single column, real text (no text in images), standard headings, no tables or text boxes for core content, contact details in the body (not in the header or footer), standard fonts.
- **Human version:** clear hierarchy (name > section > role > bullet), generous margins (at least 0.5 inch or 12 mm), body text at 10–11 pt minimum, one accent color at most, consistent date alignment.
- **Never shrink text below 9.5 pt** to fit a page. Cut content instead, and ask me what to cut.
- **CJK or bilingual resumes:** embed a font that covers every character (for example Noto Sans CJK), and check the PDF for missing-glyph boxes.

## Step 4: Build, then verify (don't skip)

1. Render the file.
2. **Page count:** exactly the target. No half-empty last page. Aim to fill at least 85% of the last page.
3. **Text layer:** run `pdftotext resume.pdf -` and check that reading order, dates and contact details survive and nothing is garbled.
4. **Visual check:** render each page to PNG and look at it. Check for overflow, orphaned headings, broken bullets and clipped text.
5. **Links:** the email and URLs are clickable and correct.

Report: files produced, page count, fill %, any text changes, and anything that failed.

## Optional add-ons

- **Two outputs** (from snehag01/rebound): always make both an ATS-safe .docx and a text-based PDF from the same source.
- **Design council** (from srksourabh/premium-resume-studio): score the design 0–100 for hierarchy, whitespace, consistency and readability, and keep improving it until it scores at least 85.
- **Portfolio site** (from JYL123/resume-to-website): turn the resume into a one-page site. Write a short design brief first, choose a visual direction that fits my personality, and keep the HTML self-contained.
- **Live preview** (from LiuMengxuan04/vibe-resume): run a local preview so I can click on a part of the page and ask for a change there.
