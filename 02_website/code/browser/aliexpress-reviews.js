// Run in the built-in browser on an open AliExpress product page. Reads only; returns the JSON for listing/reviews.json.
// Class names carry a random suffix that changes, so match on the stable middle part.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MAX = 100; // in the listing's own order; never picked by rating
const all = (root, s) => [...root.querySelectorAll(s)];
const BOX = '[class*=list--itemBox]';
const inDialog = () => all(document, `[role=dialog] ${BOX}, [class*=modal] ${BOX}`).filter((b, i, a) => a.indexOf(b) === i);

// The review block loads only once it has been scrolled near.
for (let y = 0; y < 6000 && !document.querySelector(BOX); y += 500) { scrollTo(0, y); await sleep(300); }
const nav = document.querySelector('#nav-review');
const more = nav && all(nav, 'button').find((b) => /view more/i.test(b.innerText));
if (more && !inDialog().length) { more.click(); await sleep(3000); }

// The full list sits in a dialog that loads more as it scrolls.
for (let last = -1, still = 0; still < 3 && inDialog().length < MAX;) {
  const n = inDialog().length;
  still = n === last ? still + 1 : 0;
  last = n;
  let p = inDialog()[0];
  while (p) { if (p.scrollHeight > p.clientHeight + 50) p.scrollTop = p.scrollHeight; p = p.parentElement; }
  await sleep(900);
}

const boxes = (inDialog().length ? inDialog() : all(document, BOX)).slice(0, MAX);
const text = (b, s) => b.querySelector(s)?.innerText.trim() || '';
const head = nav?.innerText.replace(/\s+/g, ' ').slice(0, 120) || '';
JSON.stringify({
  url: location.origin + location.pathname,
  shown: { average: Number(head.match(/\| ?([\d.]+)/)?.[1]) || null, count: Number(head.match(/([\d,]+) ratings?/)?.[1].replace(/,/g, '')) || null },
  reviews: boxes.map((b) => {
    const stars = b.querySelector('[class*=stars--box]');
    const [name, date] = text(b, '[class*=itemInfo]').split('|').map((x) => x.trim());
    return {
      // Filled stars only: an empty star is an icon too, so counting icons turns every review into a 5.
      rating: stars ? all(stars, '[class*=starreviewfilled]').length : null,
      icons: stars ? stars.children.length : null,
      name, date,
      body: text(b, '[class*=itemReview]'),
      variant: text(b, '[class*=itemSku]').replace(/^[^:]*:\s*/, ''),
      photos: all(b, '[class*=itemThumbnail] img').map((i) => i.src.replace(/^http:/, 'https:').replace(/(\.(?:png|jpe?g|webp))_.*$/i, '$1')).filter((u, i, a) => a.indexOf(u) === i),
    };
  }),
});
