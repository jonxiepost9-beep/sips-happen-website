import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { sniff, trimFilter } from '../src/assets.mjs';
import { build, themeCss } from '../src/build.mjs';
import { check } from '../src/check.mjs';

const template = fileURLToPath(new URL('../../_templates/page/', import.meta.url));

function run(config) {
  const dir = mkdtempSync(join(tmpdir(), 'site-'));
  writeFileSync(join(dir, 'brand.json'), JSON.stringify(config));
  const site = join(dir, 'site');
  build(dir, template, site);
  const result = check(site, dir);
  return { ...result, html: readFileSync(join(site, 'index.html'), 'utf8') };
}

test('with no inputs the page is all placeholders and passes', () => {
  const { html, problems, placeholders } = run({});
  assert.deepEqual(problems, []);
  assert.ok(placeholders.length > 20);
  assert.match(html, /\[Brand name\]/);
  assert.match(html, /No reviews yet\./);
  assert.doesNotMatch(html, /class="stars"|>0\.0<|\[Customer name\]|would recommend/);
});

test('given facts replace placeholders and are escaped', () => {
  const { html } = run({ brand: 'A <b> Co', variants: [{ name: 'Red' }] });
  assert.match(html, /A &lt;b&gt; Co/);
  assert.doesNotMatch(html, /class="swatches"/);
});

test('ratings come only from supplied reviews', () => {
  const { html } = run({ reviews: [{ rating: 5 }, { rating: 4 }] });
  assert.match(html, /<strong>4\.5<\/strong>/);
  assert.match(html, /2 reviews/);
});

test('a review shows its customer photo', () => {
  const dir = mkdtempSync(join(tmpdir(), 'site-'));
  writeFileSync(join(dir, 'me.jpg'), 'x');
  writeFileSync(join(dir, 'brand.json'), JSON.stringify({ reviews: [{ rating: 4, name: 'A', photos: ['me.jpg'] }] }));
  build(dir, template, join(dir, 'site'));
  assert.deepEqual(check(join(dir, 'site'), dir).problems, []);
  const html = readFileSync(join(dir, 'site', 'index.html'), 'utf8');
  assert.match(html, /class="review-photos"><img src="assets\/me\.jpg"/);
  assert.match(html, /1 review</);
});

test('imported reviews show where they came from', () => {
  const { html } = run({ reviewsSource: 'From AliExpress', reviews: [{ rating: 3 }] });
  assert.match(html, /class="review-source">From AliExpress</);
});

test('a review without a rating stops the build', () => {
  assert.throws(() => run({ reviews: [{ name: 'A' }] }), /rating/);
});

test('hidden blocks leave the page', () => {
  const { html } = run({ hide: ['tip', 'lifestyle', 'founder', 'more'] });
  assert.doesNotMatch(html, /Hot tip|Lifestyle photo|From our founder|love these|<!--/);
});

test('a named file that is missing stops the build', () => {
  assert.throws(() => run({ variants: [{ name: 'x', image: 'assets/no.jpg' }] }), /does not exist/);
});

test('theme values cannot break out of the stylesheet', () => {
  assert.throws(() => themeCss({ ink: 'red; } body {' }));
});

test('file type is read from the bytes', () => {
  assert.equal(sniff(Buffer.from('\0\0\0\x1cftypavif', 'latin1')), 'avif');
  assert.equal(sniff(Buffer.from('\0\0\0\x18ftypmp42', 'latin1')), 'video');
});

test('wide blank margins are trimmed, full photos are left alone', () => {
  assert.equal(trimFilter('crop=400:1000:600:300', 1600, 1600), 'crop=480:1080:560:260');
  assert.equal(trimFilter('crop=1600:1500:0:0', 1600, 1600), null);
});
