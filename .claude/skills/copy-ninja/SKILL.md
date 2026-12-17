---
name: copy-ninja
description: Mash up two pictures into an image prompt, putting the product from one photo into the scene of an inspiration photo, written for Nano Banana in technical photography language. Use whenever the user gives a product picture and a reference or inspiration picture, says "copy ninja", asks to put a product into a photo like this one, swap the item in a picture for theirs, or recreate a shot with their product, even if they never say "prompt" or "skill".
---

# Copy ninja

Two pictures go in: the **product** (what gets sold) and the **inspiration** (the look to borrow). One Nano Banana prompt comes out. You write the prompt; the user runs it.

## 1. Get both pictures and look at them

- The product photo is usually a plain-background cut-out; the inspiration is usually a styled scene. If the user's words or the pictures don't settle which is which, ask.
- If one is missing, ask for it. Never describe a picture you have not seen.
- Read can't open `.avif` (or `.heic`). Convert a copy into the scratchpad and read that:
  `ffmpeg -y -i "<input>" -frames:v 1 "<scratchpad>/ref.png"`

## 2. Study each one for a different thing

**Product, for what must not change:** silhouette and proportions, exact colour, finish (gloss, matte, clear, opaque), material, parts (lid, handle, seam, stem, base), printed marks.

**Inspiration, for what gets recreated:** aspect ratio; where the hero stands and how much of the frame it fills; every prop with its position (left, right, back, foreground) and whether it is sharp, blurred or cropped; surface; background; camera height and angle; depth of field; light direction, hardness and colour temperature; shadows; highlights; colour grade.

## 3. Make the swap physically believable

The new product rarely behaves like the object it replaces, so change what depends on the object:

- An opaque item hides liquid or contents that showed through glass.
- Reflections, rim light and shadow shape follow the new material and outline.
- Scale the product to its real size next to the props.
- If the product photo's angle differs from the scene's camera, keep the camera close to the product's angle. A very different angle makes the generator invent the hidden sides.

## 4. Write the prompt

The user attaches **only the product photo** and the scene is carried in words. This keeps the old object and its label from leaking into the result, and keeps someone else's photo out of the generator. If they ask to attach both, call them "image 1 (product, copy exactly)" and "image 2 (scene and lighting only, replace its object)".

Product fidelity goes first, because generators redesign whatever is described late or loosely. Use these sections in this order, in one code block:

```
Use the attached image as the exact product reference for <short product name>. Create a new photorealistic lifestyle product photograph with it as the hero.

PRODUCT FIDELITY (most important): <shape, colour, finish, parts, what shows through it, what must not be added>

COMPOSITION: <aspect ratio, hero position and frame fill, then each prop by position, surface, background>

CAMERA: <sensor, focal length, aperture, ISO, shutter, height and angle, focus point, depth of field>

LIGHTING: <key direction, quality and Kelvin, fill, rim, shadows, specular highlights, contact shadow>

COLOR AND FINISH: <grade, palette, contrast, roll-off, texture and grain, "not a 3D render">
```

Use real photographic terms with values that match what you see: a blurred background means a long lens and a wide aperture, a crisp flat-lay means a top-down angle and f/8. Describe the scene concretely ("amber mercury-glass votive with a lit tealight", not "cosy decor").

Leave out brand names, logos, watermarks and overlaid text from the inspiration.

## 5. Hand it over

Give, briefly:

1. One line: attach the product photo, then paste.
2. The prompt block.
3. What you left out, and anything to check against the real product (usually the parts the generator is likely to get wrong).

In this store workspace, `_shared/content-rules.md` bars reusing a competitor's photos, brands and patented designs. The prompt still makes a new image, but it follows the inspiration's layout closely. If the inspiration looks like a shop's product shot, say so once and suggest changing a few props before it goes on a page. If the product itself carries a brand or licensed character, say that too.

If the user comes back with a generated image that's off, compare it with both pictures and tighten only the section that failed.
