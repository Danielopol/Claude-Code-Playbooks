# Teach Enhance: Multi-Session Courses as Polished HTML Lessons

Adapted from the teach-enhance skill by thattimc (MIT): https://github.com/thattimc/skills. Its teaching method builds on Matt Pocock's /teach skill (MIT).

Use this when the user says "teach me X", "build a course on X", or "I want to learn X over time". Teach the topic across several sessions, and deliver each lesson as a short, self-contained HTML file with ADHD-friendly reading aids built in.

## The workspace

Treat the current folder as a workspace that remembers the learner's progress:

- `MISSION.md`: the real reason the user is learning this. Every decision is grounded in it. If it's unclear, interview the user first; a bad mission is worse than none.
- `RESOURCES.md`: trusted sources. Draw all knowledge from here and cite generously. Don't teach from guesses.
- `lessons/NNNN-slug.html`: one file per lesson.
- `GLOSSARY.md`: the course vocabulary. Use one term per concept, consistently.
- `reference/*.html`: printable reference cards.
- `learning-records/*.md`: short notes on what the learner has shown they understand. These set the level of the next lesson.
- `assets/`: one shared stylesheet and script set that every lesson links to, so the course looks like one thing.

Pace each lesson to the learner's **zone of proximal development**: just challenging enough, with one tangible win, tied to the mission.

## What a lesson is

One short HTML file that teaches **one tightly scoped thing**, grounded in `RESOURCES.md`. Every lesson has this skeleton, in order:

1. Masthead, eyebrow label (with phase), `h1` title, subtitle, and lead paragraph
2. **TL;DR box**
3. 2-4 sections with callouts, one simple inline-SVG **diagram**, and a labelled **Worked example**
4. A **Quick check** quiz mid-lesson
5. A **Retrieval check** quiz at the end
6. A **Recap box**
7. Footer: recommended source, "ask your teacher" prompt, cited references, previous and next links

## Reading aids for ADHD learners

Build these into the shared `assets/` so every lesson gets them:

- a scroll **progress bar**
- a **focus mode** that dims everything except the current paragraph
- an estimated reading time (`~N min`)
- **glossary tooltips** the first time a term appears
- an "On this page" contents list on longer lessons
- tables that scroll on mobile, and readable syntax highlighting
- a light and dark theme, with diagrams that adapt to both
- optional read-aloud with word highlighting. The browser's built-in speech synthesis needs no download.

## Workflow

1. **Mission.** Confirm `MISSION.md` (interview if needed) and set up the workspace.
2. **Sources.** Fill `RESOURCES.md` with trusted references.
3. **Lessons.** Build each lesson to the skeleton, at the learner's level, with both quizzes, a worked example, a diagram, a TL;DR and a recap. Keep the glossary, reference cards and learning records up to date.
4. **Serve it.** Serve the workspace over http so all browser features work, for example `python3 -m http.server 8137 --directory .`, then open a lesson.
5. **Next session.** Read the learning records, ask one or two retrieval questions about the last lesson, then build the next one.

## Rules

- One lesson, one idea. Split rather than stretch.
- Cite sources in every lesson. Don't invent facts, figures or quotes.
- Quiz questions test understanding, not memorised wording. Give feedback on answers.
- Keep the tone encouraging and concrete. Every lesson ends with something the learner can do or explain.
