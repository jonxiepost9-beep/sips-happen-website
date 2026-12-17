// config.js (written by the build) sets window.PAGE: variants, packs, announcements.
const { variants, packs, announcements, brand, product } = window.PAGE;

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
// "00.00" keeps the placeholder obvious until real prices go in.
const money = (n) => (n ? n.toFixed(2) : '00.00');

let at = 0, pack = 0, qty = 1, tab = 'pair', cart = 0;
const set = (sel, fn) => { const e = $(sel); if (e) fn(e); };

function render() {
  const v = variants[at], other = variants[(at + 1) % variants.length];
  const unit = packs[pack].price || 0;
  $('#hero-img').src = $('#thumb-img').src = v.image;
  $('#hero-img').alt = `${brand} ${product} in ${v.name}`;
  set('#color-name', (e) => (e.textContent = v.name));
  set('.other-img', (e) => (e.src = other.image));
  set('#pair-title', (e) => (e.textContent = tab === 'pair' ? `The ${other.name} one` : `${v.name} and ${other.name} duo`));
  set('#pair-text', (e) => (e.textContent = tab === 'pair' ? 'One for you, one for your plus-one.' : 'Both together. [Bundle savings placeholder]'));
  set('#pair-add', (e) => (e.textContent = `${tab === 'pair' ? 'Add to cart' : 'Add both'} · $${money((packs[0].price || 0) * (tab === 'pair' ? 1 : 2))}`));
  $('#qty').value = qty;
  $('#minus').disabled = qty === 1;
  $$('.js-price').forEach((e) => (e.textContent = money(unit)));
  $$('.js-total').forEach((e) => (e.textContent = money(unit * qty)));
}

function choose(group, chosen) {
  $$(group).forEach((b) => {
    const on = b === chosen;
    b.classList.toggle('is-on', on);
    b.setAttribute(b.role === 'tab' ? 'aria-selected' : 'aria-checked', on);
  });
}

$$('.swatch').forEach((b, i) => (b.onclick = () => { at = i; choose('.swatch', b); render(); }));
$$('.size').forEach((b, i) => (b.onclick = () => { pack = i; choose('.size', b); render(); }));
$$('.tab').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; choose('.tab', b); render(); }));
$('#minus').onclick = () => { qty = Math.max(1, qty - 1); render(); };
$('#plus').onclick = () => { qty += 1; render(); };

// Demo cart: counts clicks only. No checkout is connected.
let toastTimer;
$$('.js-add').forEach((b) => (b.onclick = () => {
  const main = b.id === 'main-cta' || b.closest('#sticky');
  cart += main ? qty * (packs[pack].count || 1) : b.id === 'pair-add' && tab === 'bundle' ? 2 : 1;
  $('#cart-count').textContent = cart;
  $('#cart-count').hidden = false;
  $('#toast').textContent = 'Added. Checkout is not connected yet.';
  $('#toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($('#toast').hidden = true), 2500);
}));

// Mobile carousel thumbnails
const thumbs = $$('.thumb'), slides = $$('.slide'), rail = $('#rail');
thumbs.forEach((t, i) => (t.onclick = () => rail.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft })));
rail.onscroll = () => {
  const step = slides[1].offsetLeft - slides[0].offsetLeft;
  const i = Math.round(rail.scrollLeft / step);
  thumbs.forEach((t, n) => t.classList.toggle('is-on', n === i));
};

const messages = announcements;
let msg = 0;
$$('.announce-arrow').forEach((b) => (b.onclick = () => {
  msg = (msg + +b.dataset.step + messages.length) % messages.length;
  $('#announce-text').textContent = messages[msg];
}));

$('.menu-btn').onclick = (e) => {
  e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('is-open'));
};
$$('#nav a').forEach((a) => (a.onclick = () => $('#nav').classList.remove('is-open')));

const video = $('#demo'), pause = $('#pause');
if (video) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) video.removeAttribute('autoplay'), video.pause();
  const syncPause = () => {
    pause.textContent = video.paused ? '▶' : '❚❚';
    pause.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
  };
  video.onplay = video.onpause = syncPause;
  pause.onclick = () => (video.paused ? video.play() : video.pause());
  syncPause();
}

// Mobile sticky button appears once the main button has scrolled away.
new IntersectionObserver(([e]) => {
  $('#sticky').hidden = e.isIntersecting || e.boundingClientRect.top > 0;
}).observe($('#main-cta'));

// A column taller than the screen sticks by its bottom edge, so none of it gets cut off.
const buy = $('.buy');
const setBuyTop = () => buy.style.setProperty('--buy-top', `${Math.min(84, innerHeight - buy.offsetHeight - 24)}px`);
new ResizeObserver(setBuyTop).observe(buy);
addEventListener('resize', setBuyTop);

if ($('#signup')) $('#signup').onsubmit = (e) => {
  e.preventDefault();
  $('#signup-note').textContent = 'Signup is not connected yet. Nothing was sent.';
};

render();
