# Sips Happen Style Guide

Handoff for the website builder. Sip Happens sells wine tumblers in blush pink and matte black. The look is soft, sunny and a little cheeky: pink fields, warm coral accents, arch shapes and short punny copy. Build everything to feel like a summer afternoon with a cold glass of rosé.

## 1. Brand basics

- **Name:** Sips Happen (two words, capital S and capital H).
- **Logo:** none yet. Set the name in Fraunces 600 in the ink color. Do not draw an icon or monogram in its place.
- **Products:** one tumbler in two colorways, Blush and Noir (matte black with a steel rim).
- **Taglines (placeholders):** "Pour it. Sip it. Own the mess." and "Wine tumblers for the messy, lovely moments."

## 2. Voice

- Write short. Headlines run one to five words. Body copy runs one or two sentences.
- Say "you" for the customer and "we" for the brand. Keep the tone warm, playful and confident.
- Use the name's pun in headlines and microcopy ("Sips happens", "Pour it pretty", "Spills happen. Sips happen."). Use it once per screen.
- Write in sentence case. Set eyebrows, buttons, badges and the echo headline in uppercase with CSS, not by typing capitals.
- Skip emoji.
- State facts plainly: "Dishwasher safe. Lid slides shut." No hype words.

## 3. Color

### Brand colors (same in both themes)

| Token | Hex | Use |
| --- | --- | --- |
| `blush` | `#F3C2C6` | The brand field. Hero panels, posters, ads, product tiles. Put `on-blush` text on it. |
| `on-blush` | `#262628` | Text on blush, rose, orange, peach and cream fills. |
| `rose` | `#EA6F86` | Fill for badges, arches and shapes. Never text. |
| `coral` | `#E0483A` | Fill for large shapes. Text on it only at 24px and up. |
| `orange` | `#EE8A55` | Fill for arches, highlights and the second row of the echo headline. |
| `peach` | `#F7B7A3` | Soft transition tone in illustration. |
| `cream` | `#FBEFEA` | First row of the echo headline. Use on blush or noir only. |
| `rose-wine` | `#F0B98F` | The color of rosé in a glass. Illustration only. |
| `noir` | `#232325` | The matte black tumbler and dark product tiles. |
| `silver` | `#C9CBCE` | The steel rim. Thin rules on noir fields. |
| `blush-rose` | `#B02F57` | Accent type on blush, 24px and up. |
| `blush-coral` | `#B8321F` | Headline accent on blush, 24px and up. |

### Themed colors

| Token | Blush theme (default) | Noir theme | Use |
| --- | --- | --- | --- |
| `surface` | `#FDF3F3` | `#1B1B1D` | Page background. |
| `surface-raised` | `#FFFFFF` | `#262629` | Cards, inputs, menus. |
| `blush-soft` | `#F9DEE0` | `#3A2D30` | Quiet panels, hover fills. |
| `ink` | `#262628` | `#FDF3F3` | Primary text and primary button fill. |
| `ink-muted` | `#6A5558` | `#C9B5B8` | Captions on surface only. Never on blush. |
| `rose-deep` | `#B02F57` | `#F28FA2` | Accent text and links on surface. |
| `coral-deep` | `#B8321F` | `#F59A8E` | Price accents, sale tags, error text on surface. |
| `border` | `#F0D2D5` | `#3A3033` | Decorative hairlines and card outlines. |
| `border-strong` | `#A9676F` | `#8F7A7D` | Borders on inputs and outline buttons. |
| `focus` | `#262628` | `#F3C2C6` | Keyboard focus ring. |

### Color rules

- Let `blush` be the largest area of color. Use at most two accent hues in one layout.
- Never set body text in rose, orange, peach, cream or coral.
- Contrast: ink on surface is 13:1 or better. Ink-muted on surface is 6:1 or better. Blush-coral and blush-rose on blush are about 3.9:1, so use them at 24px and up only.

## 4. Type

Load both families from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600&family=Fraunces:opsz,wght@9..144,600&display=swap" rel="stylesheet">
```

- **Display:** `"Fraunces", "Iowan Old Style", Georgia, serif`
- **Sans:** `"DM Sans", "Helvetica Neue", Arial, sans-serif`

| Style | Family | Size / line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `display-xl` | Fraunces | 72 / 72 | 600 | -0.01em | Hero headline, brand name on posters |
| `display-lg` | Fraunces | 48 / 52 | 600 | -0.01em | Page titles, section openers |
| `display-md` | Fraunces | 28 / 34 | 600 | none | Product names, card titles |
| `body-lg` | DM Sans | 18 / 28 | 400 | none | Intro paragraphs, product descriptions |
| `body` | DM Sans | 16 / 24 | 400 | none | Default body copy |
| `body-sm` | DM Sans | 14 / 20 | 400 | none | Captions, helper text, fine print |
| `eyebrow` | DM Sans | 12 / 16 | 600 | 0.16em | Small uppercase label above headlines |
| `button` | DM Sans | 14 / 20 | 600 | 0.08em | Buttons and badges, uppercase |
| `echo` | DM Sans | 32 / 36 | 600 | 0.06em | Echo headline stack, uppercase |

On mobile, scale `display-xl` down to 44px and `display-lg` down to 34px.

## 5. Spacing, radius and shadow

| Token | Value | Use |
| --- | --- | --- |
| `space-1` | 4px | Gap between icon and label |
| `space-2` | 8px | Inside badges, stacked labels |
| `space-3` | 12px | Button vertical padding |
| `space-4` | 16px | Card padding, default gap |
| `space-6` | 24px | Button side padding, gap between cards |
| `space-8` | 32px | Panel padding |
| `space-12` | 48px | Section gap on mobile |
| `space-16` | 64px | Section gap on desktop |
| `radius-sm` | 8px | Inputs, small dots |
| `radius-md` | 16px | Menus, small cards |
| `radius-lg` | 28px | Product cards, panels |
| `radius-pill` | 999px | Buttons, badges, and the top of the arch |
| `shadow-soft` | `0 12px 32px rgba(176, 47, 87, 0.16)` | Resting cards |
| `shadow-lift` | `0 20px 48px rgba(176, 47, 87, 0.24)` | Hovered cards, open menus |

Shadows tint toward rose, never gray.

## 6. Signature shapes

- **The arch.** A frame with a rounded top and a flat bottom. Use it for product photos, lifestyle photos and color blocks. CSS: `border-radius: 999px 999px 0 0;` on a box taller than it is wide (3:4 or 4:5 works best). Hide overflow so the photo crops to the arch.
- **The ring of type.** An optional circle of uppercase text ("SIP NOW  SIP NOW  ") at the top left corner of one arch per page. It is decorative: hide it from screen readers and put the real call to action in a button nearby.
- **The echo headline.** One short headline repeated four times in a stack. Row colors from top to bottom: `cream`, `orange`, `rose`, `blush-coral`. Always place it on a `blush` field. Only the last row is read by screen readers; mark the first three `aria-hidden="true"`. Use it once per layout, at 24px or larger.

## 7. Components

### Button
- Shape: `radius-pill`. Font: `button` style, uppercase. Border: 2px.
- Sizes: `md` (padding 12px 24px, 14px text) and `sm` (padding 8px 16px, 12px text).
- Variants:
  - Primary: fill `ink`, text `surface`. Hover: fill and border `rose-deep`.
  - Blush: fill `blush`, text `on-blush`. Hover: fill `rose`. Do not place on a blush field.
  - Outline: transparent, border `border-strong`, text `ink`. Hover: fill `blush-soft`.
- Disabled: 45% opacity, not-allowed cursor.
- Focus: 3px solid `focus` ring, 2px offset.
- Use one primary button per view.

### Badge
- Shape: `radius-pill`. Padding 4px 12px. 12px uppercase text, weight 600, tracking 0.08em.
- Tones: `blush` (New), `rose` (Best seller), `orange` (Limited), `noir` with `cream` text (Noir colorway), outline (plain facts like "Dishwasher safe").
- One badge per product card. Not clickable.

### Product card
- Container: `surface-raised` fill, 1px `border`, `radius-lg`, 16px padding, `shadow-soft`. Hover: `shadow-lift`.
- Top: an arch (4:5) filled with `blush`, holding the product photo centered with 16px padding. Product photos have white backgrounds, so apply `mix-blend-mode: multiply` to the image so the white disappears into the blush.
- Below, stacked with 8px gaps: badge, name (`display-md`), colorway (`body-sm`, `ink-muted`).
- Footer row: price (18px, weight 600) on the left, small primary button "Add to cart" on the right.
- Grid: two columns on mobile, three or four on desktop, 24px between cards.

## 8. Layout and imagery

- Alternate between `surface` sections and full-width `blush` sections. Put the hero on blush.
- Leave generous air around headlines. Section gap: 64px on desktop, 48px on mobile.
- Photography: the tumbler in hand, near water, flowers or a picnic. Sunlight, shallow depth of field, pink and peach light. Avoid dark bar scenes and clutter.
- Frame hero photos in an arch on a blush field.
- No icon set yet. Use text labels first. If you need icons, use a thin 1.5px outline style in `ink`.

## 9. Accessibility

- Keep keyboard focus visible on every control.
- Check every text and background pair against the contrast notes above before adding new combinations.
- Decorative copies (echo rows, ring of type) must be hidden from screen readers.
- Respect `prefers-reduced-motion`. The brand uses no required animation.

## 10. CSS starter

```css
:root, [data-theme="blush"] {
  --surface: #fdf3f3;  --surface-raised: #ffffff;
  --blush: #f3c2c6;    --blush-soft: #f9dee0;
  --ink: #262628;      --ink-muted: #6a5558;   --on-blush: #262628;
  --rose: #ea6f86;     --rose-deep: #b02f57;
  --coral: #e0483a;    --coral-deep: #b8321f;
  --blush-rose: #b02f57; --blush-coral: #b8321f;
  --orange: #ee8a55;   --peach: #f7b7a3;       --cream: #fbefea;
  --rose-wine: #f0b98f; --noir: #232325;       --silver: #c9cbce;
  --border: #f0d2d5;   --border-strong: #a9676f; --focus: #262628;
  --shadow-soft: 0 12px 32px rgba(176, 47, 87, 0.16);
  --shadow-lift: 0 20px 48px rgba(176, 47, 87, 0.24);
}
[data-theme="noir"] {
  --surface: #1b1b1d;  --surface-raised: #262629; --blush-soft: #3a2d30;
  --ink: #fdf3f3;      --ink-muted: #c9b5b8;
  --rose-deep: #f28fa2; --coral-deep: #f59a8e;
  --border: #3a3033;   --border-strong: #8f7a7d;  --focus: #f3c2c6;
}
:root {
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
  --radius-sm: 8px; --radius-md: 16px; --radius-lg: 28px; --radius-pill: 999px;
  --font-display: "Fraunces", "Iowan Old Style", Georgia, serif;
  --font-sans: "DM Sans", "Helvetica Neue", Arial, sans-serif;
}
.arch { border-radius: 999px 999px 0 0; overflow: hidden; aspect-ratio: 4 / 5; background: var(--blush); }
.arch img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; }
```

## 11. Open items

- No logo or wordmark yet.
- Taglines, voice examples and prices are placeholders.
- The black tumbler photo is 273 x 440 pixels. Replace it with a larger photo before launch.
- Product photos are reference images. Swap in your own photography with the same angle, crop and white background.
