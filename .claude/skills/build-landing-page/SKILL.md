---
name: build-landing-page
description: Build a product landing page for one of our brands and host it locally, from a style guide, product photos, a video and a reference page, using placeholders for anything missing. Use whenever the user wants a landing page, product page, website or storefront mock-up for a brand or product, wants a page "like this link", or sends layout notes on a page this workflow built, even if they do not say "skill".
argument-hint: "[brand] [reference link]"
---

# Build a landing page

The workflow lives in this workspace. This file only starts it.

1. Read `02_website/CONTEXT.md` from the workspace root.
2. Take the brand name from the request. If there is none, ask for it in the intake message of stage 01.
3. Look in each `02_website/stages/*/output/{brand}/` for what exists. Start at the first stage with no output. Layout notes on a built page mean 04_review.
4. Read that stage's `CONTEXT.md` and follow it. Load only the inputs it lists. Carry on to the next stage when its check passes.
5. After 03_build, give the local address, say what is still a placeholder or unconnected, and ask for notes.
