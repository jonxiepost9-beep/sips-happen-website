# brand.json - every field is optional

Paths are relative to the brand's intake folder, such as `assets/blush.jpg`.

```json
{
  "brand": "", "product": "", "tagline": "", "logo": "", "headerCta": "", "socialProof": "",
  "variants": [{ "name": "", "image": "", "note": "", "badge": "", "badgeTone": "rose | blush | noir | line" }],
  "packs": [{ "label": "Single", "count": 1, "price": 0 }],
  "pills": [], "perks": [], "details": [["title", "text"]], "careTitle": "", "care": "",
  "gallery": [{ "image": "", "label": "" }],
  "video": "", "poster": "",
  "howTo": { "heading": "", "lead": "", "steps": [], "tip": "" },
  "lifestyle": "", "founder": { "quote": "", "name": "", "photo": "" },
  "faq": [["question", "answer"]],
  "reviews": [{ "name": "", "date": "", "rating": 5, "title": "", "body": "", "variant": "", "photos": [] }],
  "reviewsSource": "", "recommend": null,
  "announcements": [], "fineprint": "", "signupHeading": "", "signupText": "",
  "footer": { "name": "", "address": "", "website": "", "region": "" },
  "hide": [],
  "fontsUrl": "",
  "theme": {}
}
```

- `packs[].price` is the price of the whole pack. Leave it out until the person gives it.
- `reviews` holds only real customer reviews the person supplies. The star average and count are computed from them; with none, the page says "No reviews yet." `rating` (1 to 5) is required; `title` and `body` are left off the page when empty. `photos` lists the customer's own pictures, supplied with their permission; give each file a unique name. `variant` should match a variant name.
- `reviewsSource` is a line shown above the reviews. Required in practice when they were collected elsewhere, such as "Reviews from buyers of this item on AliExpress".
- `hide` removes blocks from the page: any of `tip`, `lifestyle`, `founder`, `more`, `fineprint`, `footer`.
- `theme` maps the style guide onto these tokens: `surface`, `surface-raised`, `blush` (brand field), `blush-soft`, `ink`, `ink-muted`, `on-blush`, `rose` (accent fill), `rose-deep` (accent text), `coral-deep`, `orange` (stars), `noir` (footer), `cream`, `silver`, `border`, `border-strong`, `shadow-soft`, `arch-radius`, `display` (headline font stack), `sans` (body font stack). The names are slots, not colors.
- `arch-radius`: keep the default only if the style guide uses arches. Otherwise use `28px`.
- Check text against its background: body text needs a contrast of 4.5:1.
