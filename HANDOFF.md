# Handoff: Sips Happen landing page

A snapshot taken 2026-12-18. You are rebuilding this local product landing page from this repo.

## Get it running

Needs Node 20+, Python 3, and `ffmpeg` with `ffprobe` (used by the asset step and one test). No npm install. Run from the repo root.

```
git clone https://github.com/jonxiepost9-beep/sips-happen-website.git
cd sips-happen-website
node 02_website/code/cli.mjs build sips-happen
node --test 02_website/code/test/build.test.mjs
python -I _tools/links.py
python -m http.server 4180 --bind 127.0.0.1 --directory 02_website/stages/03_build/output/sips-happen/site
```

Open http://127.0.0.1:4180. At snapshot time the build said `check: pass` with 4 placeholders, 11 of 11 tests passed, there were 0 broken links, and rebuilding reproduced the committed site byte for byte.

## Where things are

| Path | What it is |
|---|---|
| `02_website/stages/03_build/output/sips-happen/site/` | **The current site.** Generated, so do not hand-edit. |
| `02_website/stages/01_intake/output/sips-happen/` | `brand.json` (all copy, prices, reviews, theme) and prepared assets |
| `02_website/_templates/page/` | page template (HTML, CSS, JS) |
| `02_website/code/` | builder, checks, tests |
| `02_website/stages/04_review/output/sips-happen/notes.md` | the owner's revision requests so far |
| `Websites done/Sips Happen/` | style guide, logo, original asset files, and an **earlier hand-built page** (`landing-page/`), not the current one |
| `Content Factory/Sips Happen/` | picture and video references, and a final clip |
| `AGENTS.md`, `_shared/`, `.claude/skills/` | workspace routing, rules and skills. Read `AGENTS.md` first. |

To change the page, edit `brand.json` or the template, then build. Then follow `02_website/stages/04_review/CONTEXT.md`.

## Owner's rules

- Never mention AliExpress anywhere on the page: not on reviews, reviewer names or source lines.
- Never invent ratings, reviews, prices, founder words, shipping terms or product claims. A missing input stays a visible placeholder.
- Cart, checkout and signup stay unconnected, and the page says so.
- `brand.json` "hide" removes the tip, lifestyle, founder, more, fine print and footer blocks, at the owner's request.

## Still open

- Return window, guarantee or warranty, and one FAQ answer (returns) are placeholders.
- The "coming soon" product card shows $00.00.
- Store address, country, niche and price range in `_shared/store.md` are blank.
- The Noir and Espresso hero images are small (about 190x420) and will look soft. See `assets.json`.
- `.claude/launch.json` has absolute `D:/Dropshipping/...` paths, and its `sips-happen` entry points at a folder that no longer exists. Use the server command above.
- The style guide is older than `brand.json` (two colorways, "Dishwasher safe"). Where they differ, `brand.json` is current: three colorways, hand wash.
- `02_website/code/browser/aliexpress-reviews.js` was being written in another session when the snapshot was taken. It is untested and nothing in the build uses it.

## Unresolved legal questions

- The reviews and reviewer photos in `brand.json` were collected from a supplier's AliExpress listing, and the page does not say so. `_shared/content-rules.md` forbids reusing a competitor's reviews. Showing them as this store's own customers can also break consumer protection law.
- Permission to reuse the product photos and reference videos is not recorded in this repo.
- The 7 to 12 hour insulation claim has no test evidence in this repo.
