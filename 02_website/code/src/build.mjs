// Renders a brand's page from the template. Anything brand.json leaves out becomes a visible placeholder.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const list = (v, fallback) => (Array.isArray(v) && v.length ? v : fallback);

// Grayscale on purpose: an unthemed page should look unthemed.
export const THEME = {
  surface: '#f7f7f7', 'surface-raised': '#ffffff', blush: '#e4e4e4', 'blush-soft': '#eeeeee',
  ink: '#262626', 'ink-muted': '#5f5f5f', 'on-blush': '#262626', rose: '#bdbdbd', 'rose-deep': '#4a4a4a',
  'coral-deep': '#4a4a4a', orange: '#8a8a8a', noir: '#232323', cream: '#f5f5f5', silver: '#cccccc',
  border: '#dddddd', 'border-strong': '#8c8c8c', 'shadow-soft': '0 12px 32px rgba(0, 0, 0, .10)',
  'arch-radius': '999px 999px 0 0', display: 'Georgia, serif', sans: 'system-ui, sans-serif',
};

const PLACEHOLDER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><rect x="40" y="40" width="720" height="920" rx="40" fill="none" stroke="#8c8c8c" stroke-width="6" stroke-dasharray="24 18"/><text x="400" y="510" font-family="sans-serif" font-size="44" text-anchor="middle" fill="#555">Product photo</text></svg>`;

export function themeCss(theme = {}) {
  const t = { ...THEME, ...theme };
  const lines = Object.entries(t).map(([k, v]) => {
    if (/[;{}<]/.test(v)) throw new Error(`theme.${k} may not contain ; { } or <`);
    return `  --${k}: ${v};`;
  });
  return `:root {\n${lines.join('\n')}\n}\n`;
}

export function render(brandDir, template, config) {
  const c = config;
  const files = new Map();
  // Copies a referenced file into the site; a named but missing file is an error, not a placeholder.
  const asset = (p) => {
    if (!p) return null;
    const from = join(brandDir, p);
    if (!existsSync(from)) throw new Error(`brand.json names a file that does not exist: ${p}`);
    const name = `assets/${basename(p)}`;
    if (files.has(name) && files.get(name) !== from) throw new Error(`two assets share the name ${basename(p)}`);
    files.set(name, from);
    return name;
  };
  const photo = (p, label, cls = '') => {
    const src = asset(p);
    return src
      ? `<div class="${cls} filled"><img src="${esc(src)}" alt="${esc(label)}"></div>`
      : `<div class="${cls} ph" data-label="${esc(label)}"></div>`;
  };

  const brand = c.brand || '[Brand name]';
  const product = c.product || '[Product name]';
  const variants = list(c.variants, [{ name: '[Color one]' }, { name: '[Color two]' }])
    .map((v) => ({ ...v, image: asset(v.image) || 'assets/placeholder.svg' }));
  const packs = list(c.packs, [{ label: 'Single', count: 1 }, { label: '2 pack', count: 2 }, { label: '3 pack', count: 3 }]);
  const gallery = [0, 1, 2, 3].map((i) => (c.gallery || [])[i] || {});
  const reviews = c.reviews || [];
  for (const r of reviews) {
    if (!(r.rating >= 1 && r.rating <= 5)) throw new Error('every review needs a rating from 1 to 5');
  }
  const count = reviews.length;
  const average = count ? (reviews.reduce((n, r) => n + r.rating, 0) / count).toFixed(1) : '0.0';
  const how = c.howTo || {};
  const founder = c.founder || {};
  const footer = c.footer || {};
  const video = asset(c.video);
  const poster = asset(c.poster);
  const logo = asset(c.logo);
  const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
  const countLabel = `${count} review${count === 1 ? '' : 's'}`;
  const customerPhoto = (p, r) => `<img src="${esc(asset(p))}" alt="Customer photo from ${esc(r.name || 'a reviewer')}">`;
  const reviewRow = (r) => {
    const v = variants.find((x) => x.name === r.variant);
    const reviewing = r.variant
      ? `<div class="reviewing">${v ? `<img src="${esc(v.image)}" alt="">` : ''}<p><b>Reviewing</b><br>${esc(r.variant)}</p></div>`
      : '';
    const photos = (r.photos || []).map((p) => customerPhoto(p, r)).join('');
    return `<article class="review">
    <div class="review-who"><strong>${esc(r.name || '[Customer name]')}</strong>${reviewing}</div>
    <div class="review-body"><p class="review-top"><span class="stars">${stars(Math.round(r.rating))}</span><time>${esc(r.date || '[Date]')}</time></p>${r.title ? `<h3>${esc(r.title)}</h3>` : ''}${r.body ? `<p>${esc(r.body)}</p>` : ''}${photos ? `<div class="review-photos">${photos}</div>` : ''}</div>
  </article>`;
  };
  const summary = () => {
    const bars = [5, 4, 3, 2, 1].map((n) => {
      const hits = reviews.filter((r) => Math.round(r.rating) === n).length;
      return `<li>${n} ★ <i style="--w:${Math.round((100 * hits) / count)}%"></i> ${hits}</li>`;
    }).join('');
    const recommend = c.recommend == null ? '' : `<p class="recommend"><strong>${esc(c.recommend)}%</strong> would recommend this product</p>`;
    const shots = reviews.flatMap((r) => (r.photos || []).map((p) => customerPhoto(p, r))).slice(0, 9).join('');
    const source = c.reviewsSource ? `<p class="review-source">${esc(c.reviewsSource)}</p>\n  ` : '';
    return `${source}<div class="summary">
    <div class="score">
      <p class="score-line"><strong>${average}</strong> <span class="stars">${stars(Math.round(average))}</span> <span>Based on ${countLabel}</span></p>
      <ul class="bars">${bars}</ul>
    </div>
    ${recommend}
    ${shots ? `<div class="shots">${shots}</div>` : ''}
  </div>
  <div class="review-tools">
    <button class="btn btn-outline">Filters</button>
    <div class="right">
      <button class="btn btn-outline">Write a review</button>
      <select aria-label="Sort reviews"><option>Featured</option><option>Newest</option><option>Highest rated</option></select>
    </div>
  </div>
  ${reviews.map(reviewRow).join('\n  ')}
  <div class="show-more"><button class="btn btn-outline">Show more</button></div>`;
  };
  const li = (items) => items.map((x) => `<li>${esc(x)}</li>`).join('');

  const cards = variants.slice(0, 4).map((v, i) => `
    <article class="card">
      <div class="card-media arch"><img src="${esc(v.image)}" alt="${esc(v.name)}"></div>
      <span class="badge badge-${['rose', 'blush', 'noir', 'line'].includes(v.badgeTone) ? v.badgeTone : i ? 'line' : 'rose'}">${esc(v.badge || (i ? v.name : '[Best seller]'))}</span>
      <h3>${esc(product)}</h3><p class="muted">${esc(v.note || v.name)}</p>
      <div class="card-foot"><p class="price">$${packs[0].price ? packs[0].price.toFixed(2) : '00.00'}</p><button class="btn btn-outline btn-sm js-add">Add to cart</button></div>
    </article>`);
  while (cards.length < 4) cards.push(`
    <article class="card">
      <div class="card-media arch ph" data-label="Product photo"></div>
      <span class="badge badge-line">Coming soon</span>
      <h3>[Product name]</h3><p class="muted">[Color]</p>
      <div class="card-foot"><p class="price">$00.00</p><button class="btn btn-outline btn-sm" disabled>Add to cart</button></div>
    </article>`);

  const many = variants.length > 1;
  const announcements = list(c.announcements, ['[Offer placeholder]', '[Shipping placeholder]']);
  const slots = {
    title: esc(`${brand}: ${product}`),
    fontLinks: c.fontsUrl ? `<link rel="stylesheet" href="${esc(c.fontsUrl)}">` : '',
    announcement: esc(announcements[0]),
    wordmark: logo ? `<img class="logo" src="${esc(logo)}" alt="${esc(brand)}">` : esc(brand),
    headerCta: esc(c.headerCta || 'Shop now'),
    heroImage: esc(variants[0].image),
    heroAlt: esc(`${brand} ${product} in ${variants[0].name}`),
    gallerySlides: gallery.map((g, i) => photo(g.image, g.label || `Photo ${i + 1}`, 'slide')).join('\n        '),
    thumbs: gallery.map((g, i) => (g.image
      ? `<button class="thumb" aria-label="${esc(g.label || `Photo ${i + 1}`)}"><img src="${esc(asset(g.image))}" alt=""></button>`
      : `<button class="thumb ph" aria-label="Photo ${i + 1}">${i + 1}</button>`)).join('\n      '),
    brand: esc(brand),
    product: esc(product),
    tagline: esc(c.tagline || '[One-line tagline]'),
    reviewBubble: count
      ? `<a class="bubble" href="#reviews"><span class="stars" aria-hidden="true">${stars(Math.round(average))}</span> ${countLabel}</a>`
      : '',
    socialProof: esc(c.socialProof || '[Social proof]'),
    pills: li(list(c.pills, ['[Feature one]', '[Feature two]', '[Feature three]'])),
    variantPicker: !many ? '' : `<p class="label">Pick your color: <strong id="color-name">${esc(variants[0].name)}</strong></p>
        <div class="swatches" role="radiogroup" aria-label="Color">${variants.map((v, i) => `<button class="swatch${i ? '' : ' is-on'}" role="radio" aria-checked="${!i}"><span class="dot"><img src="${esc(v.image)}" alt=""></span>${esc(v.name)}</button>`).join('')}</div>`,
    sizes: packs.map((p, i) => `<button class="size${i ? '' : ' is-on'}" role="radio" aria-checked="${!i}">${esc(p.label)}</button>`).join(''),
    perks: li(list(c.perks, ['[Shipping promise]', '[Return window]', '[Guarantee or warranty]'])),
    details: list(c.details, [['[Detail]', '[Describe it.]'], ['Material', '[Material and size facts.]']])
      .map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join(''),
    careTitle: esc(c.careTitle || 'How to care for it'),
    care: esc(c.care || '[Care instructions go here.]'),
    pair: !many ? '' : `<div class="pair">
      <div class="tabs" role="tablist"><button role="tab" aria-selected="true" class="tab is-on" data-tab="pair">Pair it with</button><button role="tab" aria-selected="false" class="tab" data-tab="bundle">Bundle and save</button></div>
      <div class="pair-card"><div class="pair-media"><img class="other-img" src="${esc(variants[1].image)}" alt=""></div>
        <div class="pair-info"><h3 id="pair-title"></h3><p id="pair-text"></p><button class="btn btn-outline btn-sm js-add" id="pair-add">Add to cart</button></div></div>
    </div>`,
    howHeading: esc(how.heading || 'How it works'),
    howLead: esc(how.lead || '[One sentence about using it.]'),
    steps: li(list(how.steps, ['[Step one]', '[Step two]', '[Step three]'])),
    tip: esc(how.tip || '[Your best-use tip goes here.]'),
    video: video
      ? `<div class="video-frame"><video id="demo" src="${esc(video)}"${poster ? ` poster="${esc(poster)}"` : ''} autoplay muted loop playsinline></video><button class="pause" id="pause" aria-label="Pause video">❚❚</button></div>`
      : '<div class="video-frame ph" data-label="Product video"></div>',
    lifestyle: photo(c.lifestyle, 'Lifestyle photo', 'faq-photo'),
    faq: list(c.faq, [['What is it?'], ['How is it different?'], ['How do I clean it?'], ['How long does shipping take?'], ['Can I return it?']])
      .map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a || '[Answer placeholder]')}</p></details>`).join('\n      '),
    founderQuote: esc(founder.quote || `[Founder quote: why you made ${brand}.]`),
    founderName: esc(founder.name || '[Founder name]'),
    founderPhoto: photo(founder.photo, 'Founder photo', 'split-media'),
    cards: cards.join(''),
    reviews: count ? summary() : '<h2>Reviews</h2>\n  <p class="no-reviews">No reviews yet.</p>',
    fineprint: esc(c.fineprint || '[Fine print or legal disclaimer goes here.]'),
    signupHeading: esc(c.signupHeading || 'Stay in the loop'),
    signupText: esc(c.signupText || 'Get on the list for news and early offers.'),
    businessName: esc(footer.name || '[Business name]'),
    businessAddress: esc(footer.address || '[Business address]'),
    website: esc(footer.website || '[Website]'),
    region: esc(footer.region || '[Country and currency]'),
  };

  // brand.json "hide" drops whole marked blocks; the markers never reach the page.
  const hide = c.hide || [];
  const shown = template.replace(/<!--(\w+)-->([\s\S]*?)<!--\/\1-->/g, (_, name, block) => (hide.includes(name) ? '' : block));
  const html = shown.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in slots)) throw new Error(`template slot {{${k}}} has no value`);
    return slots[k];
  });
  const page = { brand, product, variants: variants.map(({ name, image }) => ({ name, image })), packs, announcements };
  return { html, configJs: `window.PAGE = ${JSON.stringify(page)};\n`, files };
}

// Extra rules the template needs for optional media. Appended to the shared stylesheet.
const EXTRA_CSS = `
.logo { display: block; height: 40px; width: auto; }
.filled { overflow: hidden; margin: 0; }
.filled > img { width: 100%; height: 100%; object-fit: cover; }
@media (max-width: 1000px) { .slide.filled { aspect-ratio: 1; align-self: center; } }
.faq-photo.filled { border-radius: 28px; min-height: 400px; position: relative; }
.faq-photo.filled > img { position: absolute; inset: 0; }
.shots img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.review-photos { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.review-photos img { width: 96px; height: 96px; object-fit: cover; border-radius: 8px; }
.review-source { margin-bottom: 16px; font-weight: 600; }
.faq-row > .faq:only-child { grid-column: 1 / -1; }
.no-reviews { margin-top: 8px; color: var(--ink-muted); }
@media (max-width: 1000px) { body:not(:has(.footer)) { padding-bottom: 110px; } }
`;

export function build(brandDir, templateDir, outDir) {
  const config = JSON.parse(readFileSync(join(brandDir, 'brand.json'), 'utf8').replace(/^﻿/, ''));
  const read = (f) => readFileSync(join(templateDir, f), 'utf8');
  const { html, configJs, files } = render(brandDir, read('index.html'), config);
  mkdirSync(join(outDir, 'assets'), { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html);
  writeFileSync(join(outDir, 'config.js'), configJs);
  writeFileSync(join(outDir, 'theme.css'), themeCss(config.theme));
  writeFileSync(join(outDir, 'styles.css'), read('styles.css') + EXTRA_CSS);
  writeFileSync(join(outDir, 'script.js'), read('script.js'));
  writeFileSync(join(outDir, 'assets', 'placeholder.svg'), PLACEHOLDER_SVG);
  for (const [name, from] of files) copyFileSync(from, join(outDir, name));
}
