// Placeholder price per pack size. Change these three numbers when pricing is set.
const PRICES = { 1: 0, 2: 0, 3: 0 };

const COLORS = {
  blush: { name: 'Blush', img: 'assets/blush.jpg', other: 'noir' },
  noir: { name: 'Noir', img: 'assets/noir.png', other: 'blush' },
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
// "00.00" keeps the placeholder obvious until real prices go in.
const money = (n) => (n ? n.toFixed(2) : '00.00');

let color = 'blush', pack = 1, qty = 1, tab = 'pair', cart = 0;

function render() {
  const c = COLORS[color], o = COLORS[c.other];
  $('#hero-img').src = $('#thumb-img').src = c.img;
  $('#hero-img').alt = `Sips Happen wine tumbler in ${c.name}`;
  $('#color-name').textContent = c.name;
  $('.other-img').src = o.img;
  $('#pair-title').textContent = tab === 'pair' ? `The ${o.name} one` : 'Blush and Noir duo';
  $('#pair-text').textContent = tab === 'pair' ? 'One for you, one for your plus-one.' : 'Both colors together. [Bundle savings placeholder]';
  $('#pair-add').textContent = `${tab === 'pair' ? 'Add to cart' : 'Add both'} · $00.00`;
  $('#qty').value = qty;
  $('#minus').disabled = qty === 1;
  $$('.js-price').forEach((e) => (e.textContent = money(PRICES[pack])));
  $$('.js-total').forEach((e) => (e.textContent = money(PRICES[pack] * qty)));
}

function choose(group, chosen) {
  $$(group).forEach((b) => {
    const on = b === chosen;
    b.classList.toggle('is-on', on);
    b.setAttribute(b.role === 'tab' ? 'aria-selected' : 'aria-checked', on);
  });
}

$$('.swatch').forEach((b) => (b.onclick = () => { color = b.dataset.color; choose('.swatch', b); render(); }));
$$('.size').forEach((b) => (b.onclick = () => { pack = +b.dataset.qty; choose('.size', b); render(); }));
$$('.tab').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; choose('.tab', b); render(); }));
$('#minus').onclick = () => { qty = Math.max(1, qty - 1); render(); };
$('#plus').onclick = () => { qty += 1; render(); };

// Demo cart: counts clicks only. No checkout is connected.
let toastTimer;
$$('.js-add').forEach((b) => (b.onclick = () => {
  const main = b.id === 'main-cta' || b.closest('#sticky');
  cart += main ? qty * pack : b.id === 'pair-add' && tab === 'bundle' ? 2 : 1;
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

const messages = ['[Offer placeholder]: your gift-season message', '[Shipping placeholder]: free shipping over $00', '[Launch placeholder]: new color news'];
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
if (matchMedia('(prefers-reduced-motion: reduce)').matches) video.removeAttribute('autoplay'), video.pause();
const syncPause = () => {
  pause.textContent = video.paused ? '▶' : '❚❚';
  pause.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
};
video.onplay = video.onpause = syncPause;
pause.onclick = () => (video.paused ? video.play() : video.pause());
syncPause();

// Mobile sticky button appears once the main button has scrolled away.
new IntersectionObserver(([e]) => {
  $('#sticky').hidden = e.isIntersecting || e.boundingClientRect.top > 0;
}).observe($('#main-cta'));

// A column taller than the screen sticks by its bottom edge, so none of it gets cut off.
const buy = $('.buy');
const setBuyTop = () => buy.style.setProperty('--buy-top', `${Math.min(84, innerHeight - buy.offsetHeight - 24)}px`);
new ResizeObserver(setBuyTop).observe(buy);
addEventListener('resize', setBuyTop);

$('#signup').onsubmit = (e) => {
  e.preventDefault();
  $('#signup-note').textContent = 'Signup is not connected yet. Nothing was sent.';
};

render();
