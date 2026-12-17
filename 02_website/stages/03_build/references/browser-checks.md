# Browser checks - run at 1440px, then 375px

Measure with the page's own geometry; screenshots alone miss these.

- `document.documentElement.scrollWidth` equals `innerWidth` on both sizes. An oversize announcement bar or full-bleed background is the usual cause.
- Every image has a `naturalWidth` above 0, and the console has no errors.
- Variant swatch, pack size, quantity, add to cart and video pause each change what they should.
- Desktop: after scrolling to the end of the product section, the last photo tile and the pairing card end on the same line.
- Desktop: prices and button labels sit on one line.
- Mobile: the sticky add-to-cart bar fits the screen.
- Reset the browser viewport when done.
