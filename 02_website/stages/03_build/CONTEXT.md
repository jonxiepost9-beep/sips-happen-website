# 03_build - build, serve and test

One job: render the page and prove it works on desktop and phone.

## Inputs
- Working (this run): `../01_intake/output/{brand}/brand.json`
- Working (this run): `../02_layout/output/{brand}/blueprint.md`
- Reference (every run): `references/browser-checks.md`

Do NOT load: the template source, unless the blueprint lists differences.

## Process
1. Run `node 02_website/code/cli.mjs build {brand}`.
2. Apply any blueprint differences to the built `site/` files.
3. Add a configuration named `{brand}` to `.claude/launch.json`, running `python -m http.server {free port} --bind 127.0.0.1 --directory {absolute path of site}`. Start it in the built-in browser.
4. Run every check in `references/browser-checks.md`. Fix and repeat until they pass.

A rebuild overwrites `site/`. Make lasting changes in `brand.json`; make one-brand layout changes in a `custom.css` linked after `styles.css`, and re-add the link after a rebuild.

## Outputs
- `site/`, `check.md`, `placeholders.md` -> `output/{brand}/`

## Check
`code/src/check.mjs` writes `check.md` during the build. A fail stops the run.
