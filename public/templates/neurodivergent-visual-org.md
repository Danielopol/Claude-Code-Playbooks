# Neurodivergent Visual Organization (Mermaid)

Adapted from the neurodivergent-visual-org skill by Jack Reis (MIT): https://github.com/JackReis/neurodivergent-visual-org

When the user feels overwhelmed, stuck, or unsure where to start, turn the task, decision or schedule into a **Mermaid diagram**. Visuals move information out of working memory onto the page, make time and progress visible, and show what's next.

## When to use it

- "I don't know where to start", "this is too much", "I'm stuck"
- They can't decide between options
- "What should I focus on?" or "What's on my plate?"
- They mention executive dysfunction, time blindness or decision fatigue
- They want to see how tasks depend on each other, or track progress
- Routines, habits, energy (spoon) tracking, or how a system or process works

## Modes

**Base mode (pick one):**

| | Neurodivergent (default) | Neurotypical |
|---|---|---|
| Chunk size | 3-5 items | 5-7 items |
| Time estimates | 1.5-2x, with buffer | Standard |
| Task size | 3-10 minute micro-steps | 15-30 minute tasks |
| Language | Compassionate, validating | Direct, efficient |
| Colours | Calm blues and greens | Standard theme |
| Energy scaffolding | Explicit (spoons, breaks) | Minimal |

Use neurodivergent mode when the user mentions overwhelm, ADHD, autism, executive dysfunction, time blindness, burnout or low energy. If it's unclear, use neurodivergent mode. Switch when the user asks ("use neurotypical mode").

**Accessibility mode (optional, combine with either base):**

- **Colourblind-safe:** never rely on colour alone. Use white fills with distinct border patterns (`stroke-dasharray`), node shapes for categories, and text prefixes such as `[KEEP]`, `[DONATE]`, `[MAYBE]`, `[BREAK]`. Use border width (1-3px) for importance.
- **Monochrome:** pure black and white for printing or e-ink. Use solid, dashed and dotted borders, distinct shapes, and verbose text markers (`[✓ KEEP]`, `[? MAYBE]`).

The base mode controls language, time estimates and scaffolding. The accessibility mode controls visual encoding. Both can be active.

## Core principles

- Compassionate, non-judgemental language. Never "just do it" or "should be easy".
- Realistic time estimates with a 1.5-2x buffer. Mention energy cost, not just time.
- Break tasks into 3-10 minute micro-steps.
- Say "you can change this", which helps with perfectionism.
- Celebrate starting, not just finishing. Make "done" concrete.
- Show progress, not just what's left.
- 3-5 chunks per section, with plenty of white space and a clear visual hierarchy.
- Calm palette: the `forest` or `neutral` theme, soft blues and greens, muted tones. Avoid bright reds, oranges and clashing colours. Keep text contrast at 4.5:1 or more, and never rely on colour alone.

## Size limits

- Flowcharts: 15-20 nodes, then split into several diagrams.
- Mind maps: 3-4 levels deep.
- Pie charts: 6-8 slices.
- Add a one-line TL;DR above a complex diagram.

## Choosing the diagram

| When the user says... | Use |
|---|---|
| "I don't know where to start" | Flowchart (decision tree) |
| "This is overwhelming" | Timeline or Gantt, broken into phases |
| "I can't decide" | Quadrant chart (urgent / important) |
| "What should I focus on?" | Quadrant chart or pie chart |
| "Too many things" / "what's on my plate?" | Kanban (if supported) or state diagram |
| "Time disappears" | Timeline with sections |
| "Plan my day" | Gantt, time-blocked with buffer |
| "No energy" | Pie chart or Sankey (spoon budget) |
| "Build a habit" / "morning routine" | Flowchart (habit stacking) or timeline |
| "How does this work?" | State diagram or flowchart |
| "See the big picture" | Mind map |

## Output

1. One or two sentences of acknowledgement. Keep it short, and don't lecture.
2. The diagram in a fenced `mermaid` code block.
3. How to use it: what to do first, and the first micro-step with its time estimate.
4. Offer to adjust it, or save it to the user's notes (for example Obsidian).

Line breaks inside nodes use `<br/>`. Before sending, check the diagram's syntax: matching brackets, a valid diagram type, and no reserved words as node IDs. To edit it online, the user can paste the code block into https://mermaid.live.

## Never

- Judgemental words ("just", "should").
- Unrealistic time estimates.
- Too many nodes in one diagram.
- Bright, clashing colours, or flashing effects.
