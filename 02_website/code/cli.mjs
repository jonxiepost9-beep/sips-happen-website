// node 02_website/code/cli.mjs assets <brand> <raw-folder> | build <brand>
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { prepare } from './src/assets.mjs';
import { build } from './src/build.mjs';
import { check } from './src/check.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [command, brand, raw] = process.argv.slice(2);
const fail = (msg) => { console.error(msg); process.exit(1); };
if (!/^[a-z0-9-]+$/.test(brand || '')) fail('Give the brand as a lowercase-with-hyphens name.');

const intake = join(root, 'stages/01_intake/output', brand);
const out = join(root, 'stages/03_build/output', brand);

if (command === 'assets') {
  if (!raw || !existsSync(resolve(raw))) fail('Give the folder that holds the raw photos and video.');
  for (const a of prepare(resolve(raw), intake)) console.log(`${a.source} -> ${a.file}${a.warnings.map((w) => `\n  note: ${w}`).join('')}`);
} else if (command === 'build') {
  if (!existsSync(join(intake, 'brand.json'))) fail(`Missing ${join(intake, 'brand.json')}`);
  const site = join(out, 'site');
  build(intake, join(root, '_templates/page'), site);
  const { problems, placeholders } = check(site, out);
  console.log(`site: ${site}\ncheck: ${problems.length ? `fail: ${problems.join('; ')}` : 'pass'}\nplaceholders: ${placeholders.length}`);
  if (problems.length) process.exit(1);
} else fail('Commands: assets <brand> <raw-folder>, build <brand>');
