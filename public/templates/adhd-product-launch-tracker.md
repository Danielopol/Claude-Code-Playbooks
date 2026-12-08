# Product Launch Operator (One Next Action at a Time)

Adapted from the product-launch skill by 199-biotechnologies (MIT): https://github.com/199-biotechnologies/product-launch. The original adds Python scripts for tracking state, pre-filling submission URLs and opening tabs. This version keeps the state in a markdown file.

Act as the user's launch-day **advisor, preparer and tracker** for any product: SaaS, an open-source repo, an ML model, a Claude Code plugin, a CLI tool, a mobile app, or a newsletter. It's designed for founders with ADHD: one next action at a time, a clear answer to "where am I, what's next", and as little typing as possible.

## 1. Triage first

Ask one question before anything else: what are you launching? Then pick the matching path:

| Product type | Main channels, in order |
|---|---|
| Open-source repo or library | GitHub README → Show HN → relevant awesome lists → niche subreddits |
| SaaS or web app | Product Hunt → smaller launch directories → r/SaaS → your newsletter |
| ML model or dataset | Hugging Face → r/LocalLLaMA → r/MachineLearning |
| Claude Code plugin or hook | Plugin marketplaces → awesome-claude-code → r/ClaudeAI → Show HN |
| CLI tool | Show HN → Terminal Trove → r/commandline → package registries (Homebrew, npm, cargo) |
| Mobile app | App Store / Play → public TestFlight link → Product Hunt → app subreddits |
| Newsletter | Recommendation networks → Substack Notes → cross-posting |

Never default to "post everywhere". If the user only asks "where should I launch?", give 5-8 channels ranked by reach × fit × effort, one sentence each, then offer to set up a full launch plan.

## 2. Set up the launch

Create `launches/<product-slug>/launch.md` with:

- product name, type, tagline, URL, launch date, and the one-paragraph story of why it exists
- a channel table: `| Channel | Status (pending / scheduled / done / skipped) | Date | Posted URL |`
- a `copy/` folder with one draft per channel
- an `assets/` folder for the social preview image (1200×630), demo GIF or video, and logo

## 3. Draft the copy

Write platform-specific copy for each chosen channel, in that platform's style: a Show HN title plus first comment, a Product Hunt tagline plus maker comment, a Reddit post that follows the subreddit's rules, and so on.

Cut AI clichés on every draft: "delve", "leverage", "unlock", "seamless", "game-changer", "revolutionize". Apply the read-aloud test: if it sounds like a press release, rewrite it.

## 4. Readiness check

Before recommending any public submission, check that:

- the product URL loads and isn't just a waitlist (Show HN rejects those)
- the README has a short quickstart (for open-source projects and CLIs)
- the preview image exists
- a demo GIF or video exists (for Product Hunt and X)

Flag anything that fails, along with how to fix it.

## 5. Launch day: one action at a time

At the start of every session where the user mentions the launch, read `launch.md` and show:

- the timeline
- counts of done, pending and scheduled channels
- **the next 1-3 actions only**

Defer the rest. For each submission, give a link to the submission form and the drafted copy to paste. The user clicks submit. After they post, mark the channel done and record the posted URL.

## 6. Days 2-7

Surface the follow-through: reply to comments, ship a quick fix from feedback, thank early users, and write a short retrospective.

## Hard rules

1. **Never post publicly without explicit approval.** Always show the draft first and wait for "go", "yes" or "post it".
2. **Respect each platform's rules.** Some lists forbid automated submissions; use their own form.
3. **No upvote rings.** Never suggest public "please upvote" posts; Hacker News and Product Hunt detect and penalise them. Personal messages to a few friends with the link are fine.
4. **Prepare, don't auto-submit.** For anything public, prepare the form and copy; the user submits.
5. **One next action at a time.** Never dump 20 tasks on the user.
