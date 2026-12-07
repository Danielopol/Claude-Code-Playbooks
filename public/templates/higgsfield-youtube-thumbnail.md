# YouTube Thumbnails with Higgsfield: Working Guide

This project uses the `higgsfield-youtube-thumbnail` skill from Higgsfield AI (MIT licence, https://github.com/higgsfield-ai/skills) to make YouTube thumbnails, Shorts covers and Instagram video covers.

This file is a working guide, not the skill itself. The skill drives the `higgsfield` command-line tool, which generates images on Higgsfield's servers and spends credits from the user's Higgsfield account. Install the skill first (see "Install"). This guide tells Claude when to use it, what to ask for, and which choices belong to the user.

## Install (once per machine)

Use one method:

- `npx skills add higgsfield-ai/skills`
- Or in Claude Code: `/plugin marketplace add higgsfield-ai/skills`, then `/plugin install higgsfield@higgsfield`

If the `higgsfield` CLI is missing, the skill installs it by piping the vendor's install script to the shell (macOS and Linux only). Tell the user before that runs and let them decide. Signing in is the user's job: when the CLI says the session expired, ask them to run `higgsfield auth login` themselves, then wait.

## When to use it

Use the skill when the user wants a thumbnail or cover for a video: "make a thumbnail for this video", "Shorts cover for my cooking clip", "four thumbnail options for my review of X".

Not for making the video itself, product photos or marketplace listings. Higgsfield has separate skills for those.

## What to have ready

Give the skill only what the brief doesn't already say:

- **The video's topic and the honest promise the thumbnail can make.** The image may exaggerate, but it must not claim anything the video doesn't deliver.
- **Who appears:** zero to three people. Face photos are needed for real people. If a concept needs a person and no photo was given, ask the user whether to use them, someone else they provided, or a made-up character.
- **Optional:** a logo (flat or turned into a 3D object), a 2-4 word headline, and a reference thumbnail whose style they like.
- **Shape:** 16:9 for YouTube (default), 9:16 for Shorts, 4:5 for Instagram.
- **One final image or a set of options.** About four options is typical; the skill caps a run at 16 generations.

## Rules to keep

1. **Only use faces with permission.** The skill copies a person's identity closely from their photo. Use photos of the user or of people who agreed to it, never someone else's face without consent.
2. **A reference thumbnail is for style only.** The skill studies it for energy, framing and colour but never sends it to Higgsfield or copies its people or exact layout. Keep it that way.
3. **Clean image by default.** The default output has no text. Add a headline as an overlay (five styles: Beast, Fire, Neon Lime, Clean Glass, Marker) or bake it into the image only when the user asks.
4. **Every generation costs credits.** Confirm before large variant sets, and don't regenerate the whole image when the user asked for a small edit.

## How a run goes

1. The skill brainstorms at least five honest concepts using 16 thumbnail patterns: posed portrait, before/after, size difference, a product as the answer, a map or aerial view, a big "Day N" badge and others. It picks the one with the strongest open question the video answers.
2. It renders the main image in 4K with the Nano Banana Pro model, with one call per option.
3. It checks each result: faces match the photos, no stray text, the face and hero object still read at about 120 pixels wide, and the image is true to the video.
4. It returns image links with short labels (for example "shock / close-up") and lets the user pick.
5. Small edits to the chosen image change only one thing: the expression, the background, the background colour or the rim-light colour. Everything else stays as it is.

## What makes a good thumbnail

- One clear focal subject and no clutter
- A question the viewer wants answered, and the video really answers it
- High contrast, readable at phone size
- Emotion or intrigue on any face
- Reads in under a second in a busy feed
