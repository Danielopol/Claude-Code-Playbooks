# ADHD Filter: Lossless Note Reformatting

Adapted from the adhd-filter skill by dclnt (MIT): https://github.com/dclnt/adhd-filter

When the user says "adhd-filter" followed by a file path, a glob, a folder, or pasted text, restructure that content so it's easier to read with ADHD. **Change only the layout, never the information.** Don't paraphrase, don't remove anything, and don't add facts.

## What to process

| Input | What to do |
|---|---|
| A file path | Process that file |
| A glob (`notes/*.md`) | Process every match that isn't already filtered |
| A folder | Process every `.md` file in it that isn't already filtered |
| Pasted text, no path | Format it and return the result in chat. Don't write a file |

A file is already filtered if its frontmatter has `adhd_filtered: true`. Skip it unless the user says `--force`. If nothing matches, say "No files matched. Check the path or glob." and stop. Before writing, list the targets: "Filtering N file(s): [names]".

## Before you change anything

For each file, work out:

1. the single most important takeaway (this becomes the BLUF)
2. how many `##` sections there are (4 or more need a table of contents)
3. the key fact in each section
4. warnings, gotchas and practical tips that the text already contains
5. connections between ideas that the text already makes
6. 3-5 open questions to think about, answerable from the text alone

## The format

1. **Frontmatter.** Add `adhd_filtered: true` and `adhd_filtered_at: "<ISO timestamp>"`. Don't touch other fields. If there's no frontmatter, add a block with just these two.
2. **BLUF.** Straight after the frontmatter, before the title:
   ```markdown
   > [!BLUF] Bottom Line
   > 1-3 sentences, boldest claim first, taken from the content.
   ```
3. **Load estimate.** On the line after the `#` title: `**Load:** ~N min · N key concepts · N equations`. Use about 200 words a minute, count distinct ideas, and count `$...$` and `$$...$$` blocks.
4. **Contents.** Only when there are 4 or more `##` sections: a bulleted list of links to the section anchors, between two `---` lines.
5. **Inside each `##` section:**
   - Bold the lead sentence of the first paragraph, unless it's already bold.
   - In any paragraph of 4 or more sentences, add a blank line after the third sentence.
   - Turn a bullet list of 3 or more items into a table only when every item is one line with the same shape (term and description, condition and result) and no item contains code, a wikilink or a callout.
6. **Callouts.** Place each one after the passage it points to. The callout is a signpost, not a replacement for the text:
   | Callout | When |
   |---|---|
   | `[!KEY]` | Once per major section: its most important fact |
   | `[!CAUTION]` | A gotcha or common mistake the text already warns about |
   | `[!TIP]` | A practical hint or worked example already in the text |
   | `[!INSIGHT]` | A connection between two ideas that the text already makes |

   Callout text must quote the section or only reorder its words. Don't add a callout type to a section that already has one of that type.
7. **Thoughts to Ponder.** Add this at the end, before any Related or Cross-Links section. Write 3-5 gentle, open prompts: the core idea, a nuance or exception, where it shows up in practice, a common mix-up ("what makes X different from Y?"), and optionally how two ideas fit together. Phrase them as open questions, not a quiz. Don't include answers, and don't bring in ideas that aren't in the text.
8. **Related links.** If the file has a Related Concepts or Cross-Links section, move it to the very end and give each `[[wikilink]]` a one-line reason.

## Check before writing

- Every equation, definition and table row is still there, word for word.
- No prose has been paraphrased, and nothing was added or removed.
- Every callout uses only text that is already in its section.
- Every prompt can be answered from the text alone.
- The section count is the same as before, and no section has fewer sentences, rows or list items than before.

## Writing and reporting

- Files are overwritten in place. Running the filter again is safe because filtered files are skipped.
- Report tersely, without echoing the content:
  ```
  Filtered 2 file(s):
    notes/calculus-limits.md   (+BLUF, +3 callouts, +5 ponder prompts)
  ```
