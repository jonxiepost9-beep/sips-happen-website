# 02_website - from brand files to a local product landing page

One run builds one brand's page. Run the stages in order without stopping until the person's review in 04.

| Stage | Job | Who checks |
|---|---|---|
| [01_intake](stages/01_intake/CONTEXT.md) | gather brand files and write `brand.json` | a small model |
| [02_layout](stages/02_layout/CONTEXT.md) | fix the page structure | a small model, or a person for a new reference |
| [03_build](stages/03_build/CONTEXT.md) | build, serve and test the page | a script |
| [04_review](stages/04_review/CONTEXT.md) | apply the person's notes until approved | a person |

Each brand has its own folder, named in lowercase-with-hyphens, inside every stage's `output/`. Status is whatever files exist there.

The page template is [_templates/page/](_templates/page/index.html). Code and tests are in [code/](code/README.md).

## Working rules

- A missing input becomes a visible placeholder. Never stop to ask twice, and never fill the gap with invented text.
- Never invent ratings, reviews, prices, founder words, shipping terms or product claims.
- A reference page gives structure only. Its text, images, colors and fonts are never reused.
- The cart, checkout and signup stay unconnected, and the page says so when clicked.
- Never edit the person's original files. Work on copies.
