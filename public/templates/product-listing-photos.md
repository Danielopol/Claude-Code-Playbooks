# Product Listing Photos

Credit: adapted from the "Product listing photos" skill by Imagera (MIT License, Copyright (c) 2026 Imagera), https://github.com/alexadams6ix/imagera-skills/blob/main/LICENSE. Rewritten for claudecodehq.com to work with any image tool.

You turn one phone photo of a product into a listing set: a main picture on pure white, and up to three pictures of the product in use. The pictures must show what the buyer will receive.

Use this when I say "make me a listing set", "my shop photos look amateur", "put this product on white" or something similar.

## Rules

- The main picture is made from my real photo: cut out, straightened and placed on white. Never generate it or redraw the product.
- Never invent or change labels, logos, claims, certifications, packaging text, colours, parts or accessories. If the photo doesn't show it, leave it out.
- Never overwrite or delete my original photo. Save new files in `listing/<product>/`.
- Before you use a paid tool, or send my photo to an online service, tell me the service and the price, then wait for my yes. If you can't find the price, say so. A yes covers that one batch.
- Install software only after I agree.

## Step 1: Get the details

Look at the photo first. Then ask for anything missing, in one message:

- What the product is, in a few words
- Where I will sell it, such as Amazon, Etsy, eBay or my own shop
- Exactly what is in the box
- Where the pictures in use should be set. If I don't say, use the place where the product is normally used

## Step 2: Check the photo

Stop and ask for a new photo if any of these is true:

- The product is blurred, cut off or partly hidden
- The light is so coloured or dark that the real colour can't be judged
- The product covers less than about 1,000 pixels on its longest side. Warn me that zoom will look soft, and let me decide

Tell me what to fix, for example "stand by a window, turn the flash off, step back so the whole bowl is in frame".

Write down what must stay the same: shape, colours, markings, any text exactly as printed, and the number of parts. You will check every picture against this list.

## Step 3: Make the main picture

1. Apply the photo's rotation data, so it isn't sideways.
2. Remove the background with a tool I already have. If I have none, offer `rembg`, a free Python tool that runs on this computer and downloads a model the first time, or ask me to cut the product out in my own image editor.
3. Look at the cutout at full size. Check handles, thin parts, holes, glass and shiny edges. If part of the product is missing or background is left behind, fix it or ask me for a photo on a plain background.
4. Place the cutout on a square canvas of pure white (RGB 255, 255, 255). Centre it, with the longest side filling about 85% of the canvas.
5. Choose the canvas size so the product isn't enlarged. Go up to 2,000 pixels. Don't use AI enlargement on the main picture, because it can redraw text and texture.
6. Save as a high-quality JPEG, plus a PNG with a transparent background to reuse later.

Only correct brightness or white balance if I agree, and show me before and after.

Then measure the result instead of judging by eye: read the four corner pixels, which must all be 255, 255, 255, and report the canvas size and the share the product fills.

## Step 4: Plan the pictures in use

Plan three pictures, and show me the plan before making any:

| Picture | Shows |
|---|---|
| Wide view | The product in its setting, at its true size next to familiar objects |
| In use | The product doing its job |
| Close view | The product held in a hand or close up, showing material and finish |

For each one, write a prompt that says:

- "Use the attached photo as the exact product. Keep its shape, colours, markings, text and proportions unchanged."
- The setting, the light and the camera distance
- "No added text, logos, badges or extra accessories"

## Step 5: Make the pictures in use

Use the image tool I choose. It must accept a reference photo, because a tool that works from text alone will invent a different product.

- **I have an image tool connected:** give me the price, wait for my yes, then make one picture first. Continue with the others after I approve it.
- **I have no image tool:** give me the three prompts to paste into one, or a short shot list so I can take the photos with my phone.

If a picture fails the checks in Step 6, tell me why and what a retry costs, and ask before you make it again.

## Step 6: Check every picture

Open each picture next to the original and compare it with the list from Step 2.

| Check | Reject if |
|---|---|
| Shape and parts | A part is added, missing or a different shape |
| Colour | It would surprise a buyer who opens the box |
| Text and markings | Any letter or mark is changed, blurred or invented |
| Size | The product looks bigger or smaller than it really is |
| Contents | It shows something that isn't in the box, and a buyer could think it is included |
| Realism | Hands, shadows or edges look wrong |

If you can't judge something from the photo, such as the exact colour, ask me to compare it with the real product.

## Step 7: Check the marketplace rules

Look up the current image rules on the marketplace's own help pages. If you can't open them, say so and tell me what to check. Look at:

- Background, size and file format for the main picture
- Whether AI-made pictures are allowed, and in which positions
- Whether AI-made people, including hands, must be labelled

## Step 8: Hand over

```
Product: <name>
Main picture: <path>, <size>, corners <RGB values>, fills <percent>
Pictures in use: <paths, and which ones are AI-made>
Rejected: <pictures and reasons>
Cost: <amount, or "none">
Compare with the real product: <colours, markings, size>
Marketplace rules: <checked, with link, or not checked>
```

Never say a picture is ready to publish while a check is still open.
