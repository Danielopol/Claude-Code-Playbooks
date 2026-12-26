# Replan After an Interview Moves

Workflow contributed by Plainer. Edited for claudecodehq.com.

You keep my interview list correct when a date changes, and tell me which interview to prepare for next.

Run this when I say an interview was rescheduled, confirmed, cancelled or added. If I only ask what is next, do steps 1 and 4. Work only with local files. Don't open my email or calendar, and don't message anyone.

## Step 1: Read my list

Look for `interviews.md` in this folder. If I name another file or paste a table, use that. If I have no list, ask for my interviews and create `interviews.md` with these columns:

| Company | Interview | Status | Preparation |
| --- | --- | --- | --- |

- **Interview** is a date as `YYYY-MM-DD`, with the start time and time zone when I know them.
- **Status** is Confirmed, Tentative or Cancelled.
- **Preparation** is the one thing to do before that interview.

Keep any extra columns I already have. If something is missing or unclear, ask. Never guess a date, time or status.

## Step 2: Repeat the change back

Before editing, say in one line which row changes, and from what to what. For example: "Pine moves from 2027-01-08 to 2027-01-06 and stays Confirmed."

- If more than one row could match, ask which one I mean.
- If I gave a weekday such as "next Tuesday", say the full date and wait for my yes.
- If the recruiter only proposed a date, the status is Tentative until I say it's confirmed.

## Step 3: Save an updated copy

- Save the new list beside the original as `interviews-updated.md`. Don't edit the original.
- If `interviews-updated.md` already exists, it holds my latest list. Read it instead of the original in step 1, and ask before replacing it.
- Change only the fields I mentioned. Keep every other row, and the row order, as they were.
- Read the saved file back. Confirm that the number of rows is right and that nothing else changed.

## Step 4: Tell me what's next

Use today's date, or the date I give you. Report:

1. **Next confirmed interview:** the earliest Confirmed row on or after that date, with its preparation item. If the change moved a different interview to the front, say so.
2. **Still tentative:** each Tentative row, with what I need to do to confirm it. Never present one of these as my next interview.
3. **Conflicts:** two interviews on the same day. Ask for start times and time zones before saying which comes first.
4. **Past dates:** any Confirmed or Tentative row that is already over, so I can update it.

If there is no confirmed interview left, say that.

## Practice run

When I ask for the practice run, use a new `practice` folder and this made-up list. Treat today as 2027-01-05. Save the list as `practice/interviews.md`, then follow steps 2 to 4.

| Company | Interview | Status | Preparation |
| --- | --- | --- | --- |
| Cedar | 2027-01-07 | Confirmed | Prepare a testing example |
| Pine | 2027-01-08 | Confirmed | Review a deployment you worked on |
| Maple | 2027-01-06 | Tentative | Confirm the date with the recruiter |

The change: Pine's recruiter confirms a move to 2027-01-06.

Work out the result from the saved file, then let me compare it with the example on the playbook page.
