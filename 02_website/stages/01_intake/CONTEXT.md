# 01_intake - gather the brand files

One job: turn what the person has into `brand.json` and web-ready assets.

## Inputs
- Working (this run): the person's style guide, product photos, video, reference link and facts, as paths or chat
- Reference (every run): `../../../_shared/content-rules.md`
- Reference (every run): `references/brand-json.md`

Do NOT load: other brands' folders or the built template.

## Process
1. Ask once, in one message, for: brand name, product name, style guide, product photos, video, reference page, prices, and colors or other variants. Say that anything skipped becomes a placeholder. Skip what the request already gave.
2. If there are photos or video, run `node 02_website/code/cli.mjs assets {brand} "{raw folder}"`. Open each converted image to learn which variant it shows.
3. Write `brand.json` as `references/brand-json.md` describes. Leave unknown fields out; the build fills them with placeholders.
4. Report the notes in `assets.json` (wrong extension, small photo) to the person at the end of the run.

## Outputs
- `brand.json`, `assets/`, `assets.json` -> `output/{brand}/`

## Check
A small model answers: does every value in `brand.json` come from the person's files or words, or from a photo or video it can be seen in? Write `check.md` beside it, first line `pass` or `fail: <why>`.
