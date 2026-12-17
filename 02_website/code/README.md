# Website builder code

Run from the workspace root. Needs Node 20 or newer, and `ffmpeg` with `ffprobe`.

- `node 02_website/code/cli.mjs assets {brand} "{raw folder}"`: detect real file types, convert, compress video, report weak files to `assets.json`
- `node 02_website/code/cli.mjs build {brand}`: render the site and write `check.md` and `placeholders.md`
- `node --test 02_website/code/test/build.test.mjs`
