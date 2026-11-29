# The Mystic Medics — Website Prototype

A static, multi-page prototype for Dr Val Oje and Dr Uzo Oje's unified ministry
platform. Plain HTML/CSS/JS — no build step, no dependencies. Deploys to
Vercel as-is.

## What's here

```
index.html                 Home
dr-val.html                About Dr Val
dr-uzo.html                About Dr Uzo
swat.html                  SWAT community
swat-tv.html                SWAT TV (livestream + video library)
books.html                 Books & publications library
healing-demystified.html   Book landing + interactive workbook demo
school-of-healing.html     Programme overview + enrolment form
messages.html              Messages / teaching library
events.html                Events & speaking itinerary
contact.html               Contact form
css/style.css              Design system (colors, type, components)
js/script.js               Nav, dropdowns, scroll reveal, form demo
```

## Design system

- **Colors**: deep navy (`--navy`) + warm gold (`--gold`) + cream background
  (`--cream`) + a sage green accent (`--sage`) for "healing" touches.
- **Type**: Playfair Display (headings, serif gravitas) + Inter (body, clean
  and readable). Loaded from Google Fonts.
- All tokens live at the top of `css/style.css` under `:root` — change a
  color or font there and it updates everywhere.

## Deploying to Vercel

**Fastest path (drag-and-drop):**
1. Go to vercel.com → "Add New Project" → "Deploy" → drag this whole folder
   into the upload area. No framework/build settings needed — Vercel
   detects it as a static site.

**Git path (recommended for ongoing work):**
```bash
cd themysticmedics
git init
git add .
git commit -m "Initial prototype"
# push to a new GitHub repo, then:
# vercel.com → Add New Project → Import that repo
```
No `vercel.json` or build command is required — every `.html` file is
served at its own path (e.g. `/swat.html`).

## What's a placeholder right now

Anything in `[brackets]` is a stand-in: bios, event details, book copy,
module titles, prices, social links. Photos are intentionally abstract
color-block avatars rather than real images — drop real photos into
`/images` and swap the relevant `<div class="person-avatar">` /
`.hero-figure` blocks for `<img>` tags when ready.

## Where the real backend plugs in later

- **Forms** (`contact.html`, `school-of-healing.html`): each `<form
  data-proto-form>` currently just shows a success message via
  `js/script.js`. Point the `action`/`fetch` at your real endpoint
  (email service, Google Sheet, CRM) when ready.
- **Healing Demystified workbook**: built to preview the planned
  `workbook.themysticmedics.com` experience — chapter list, progress bar,
  a sample reflection + multiple-choice exercise. Swap in real chapters
  once content and scoring rules are supplied; the conditional-feedback
  hook is already demonstrated in `healing-demystified.html`.
- **SWAT TV**: the "Live Now" card is a static mock. Once you have a
  YouTube Data API key, that card becomes a script that checks the
  channel's live status and swaps the embed automatically.
- **Events / Messages / Books**: currently static placeholder cards.
  These map cleanly to a simple database (events, media items, books)
  once you're ready to wire up a CMS or custom backend — the HTML
  structure per card won't need to change, just templated from data.

## Browser support

Modern evergreen browsers (Chrome, Safari, Firefox, Edge). No IE11 support.
