# Replan after an interview changes

When the user asks to run the fictional interview exercise, use the following practice scenario. Use only files in the new practice folder. The two files you may create are `interviews-before.md` and `interviews-after.md`. Leave any file that already exists in place and ask before replacing it. Use the supplied fictional data. Use the local practice files. Skip web browsing and leave email and calendar integrations out of the exercise.

## Practice input

Reference date is **2027-01-05**. Write these exact data rows in a Markdown table in `interviews-before.md`.

| Company | Interview | Status | Preparation |
| --- | --- | --- | --- |
| Cedar | 2027-01-07 | Confirmed | Prepare a testing example |
| Pine | 2027-01-08 | Confirmed | Review a deployment you worked on |
| Maple | 2027-01-06 | Tentative | Confirm the date with the recruiter |

## First pass

Pine's recruiter confirms a move from January 8 to January 6.

1. Read the three input rows. Find the earliest confirmed interview on or after the reference date.
2. Create `interviews-after.md` with the same three rows in the same order. Change only Pine's date to `2027-01-06`.
3. Read the saved table back. Check that Cedar and Maple match the original rows, that Pine's date is the only changed field, and that all three rows remain. Open `interviews-before.md` again and verify the original date is still present there.
4. Report the next confirmed interview and its preparation item. Report the tentative interview separately with its confirmation action. Pine is next on January 6. Maple remains tentative on January 6.

## Later practice

When the user returns for a second exercise, read the saved updated table before proceeding. Use the same reference date for this fictional replay. Cedar moves to January 5 and remains confirmed. State the proposed date change and let the user decide whether to save it. If they approve, change only Cedar's date in `interviews-after.md` and read back both files. Confirm that `interviews-before.md` is unchanged. Cedar is now the earliest confirmed interview. Pine remains confirmed on January 6 and Maple remains tentative.

For a real list with more than one confirmed interview on the same date, ask for the start times and time zones before claiming which one comes first.
