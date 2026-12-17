# 02_layout - fix the page structure

One job: decide what sits where, before building.

## Inputs
- Working (this run): `../01_intake/output/{brand}/brand.json` and the reference link, if the person gave one
- Reference (every run): `references/default-blueprint.md`

Do NOT load: the style guide or product photos.

## Process
1. With no reference link, or the link the default came from, write `blueprint.md` holding the line `Default blueprint.` and go on.
2. For a new link, open it in the built-in browser at 1440px and 375px wide. Decline popups and cookie extras; sign up to nothing.
3. Record section order, column ratios, where titles and buttons sit, spacing, corner radius, and the mobile stacking order. Record structure only.
4. Write `blueprint.md` as the differences from the default. Stage 03 applies them to the built copy, never to the template.

## Outputs
- `blueprint.md` -> `output/{brand}/`

## Check
For the default, a small model confirms the file says so. For a new reference, show the person the differences and wait. Write `check.md`, first line `pass` or `fail: <why>`.
