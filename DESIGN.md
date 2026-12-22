# Site 2: light medical theme (client sample)

A second, visually distinct design for Dr. Rinkesh Kumar Bansal's landing page, made as a sample to show the client next to Site 1. Read `../site 1/DESIGN.md` first for the brief, content rules and open launch items; they apply here too. This file covers only what is different.

## How it differs from Site 1

| | Site 1 | Site 2 |
|---|---|---|
| Mood | Deep pine green, editorial, calm | Light and airy: sky blue + mint on white |
| Fonts | Schibsted Grotesk + Figtree | Lexend (headings) + Nunito Sans (body) |
| Hero | Text left, portrait in a dark green block | Flat pale-blue band; cut-out portrait rising out of a sky circle with two hairline echo rings (the scan signature), three static chips, booking bar overlapping the hero's bottom edge |
| Conditions | One interactive organ map | Card grid; each card has a real medical illustration of its organ |
| Procedures | Large EUS panel + 3 cards | Separate EUS spotlight + tabbed procedures |
| Booking CTA on desktop | Floating pair, right edge, centred | One grouped tab (Call above WhatsApp) stuck to the right edge, vertically centred, all screen sizes; labels slide out on hover |
| Mobile | Bottom action bar | The same right-edge tab + "Book" in the header |
| Extras | — | Top info bar (emergency 112, locations), count-up stats row, 3-step "how booking works" |

## Tokens (`src/app/globals.css`)

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0E2A3B` | Text, top info bar |
| `slate` | `#526A7C` | Secondary text |
| `line` | `#DCE8F1` | Borders and rings |
| `blue` / `blue-deep` | `#1D6FD8` / `#1457B0` | `blue`: primary buttons, links, highlighted organ. `blue-deep`: blue text on tinted surfaces, stat figures, booking panel (solid) |
| `sky` / `sky-2` | `#EAF3FD` / `#D4E6FB` | Light blue backgrounds, icon tiles |
| `green` / `green-deep` | `#1D9E6A` / `#13774F` | `green` for ticks and icons only; `green-deep` for any green text or a green button with white text (AA contrast) |
| `mint` / `mint-2` | `#E4F6EE` / `#C9ECDC` | Light green backgrounds |
| `cloud` | `#F6F9FD` | Alternate section background (conditions, procedures, FAQ) |
| `haze` | `#F0F6FD` | Hero band |
| `mint-soft` | `#F1FAF5` | Transplant section |
| WhatsApp | `#25D366` | WhatsApp buttons only |

## Rules from the polish pass

- No hue gradients on surfaces, no blurred blobs, no dotted textures. Sections are flat tints; the only colour blend is the faint mint glow inside the hero circle.
- Headings are Lexend 500 (not 600), tracking `-0.015em`. Body and labels are Nunito Sans; buttons stay 600.
- Shadows are neutral ink and small (`0 8px 24px -12px rgba(14,42,59,.28)`), always with a `ring-line` hairline. No coloured shadows.
- Radius scale: controls 10–12px, cards 20px, media 24px, booking panel 32px (form inside it 16px). Buttons and tabs stay pills.
- Eyebrows are plain coloured text, not pills. Icons sit bare in text colour, not in tinted tiles, except the quick-booking bar and hero chips.
- Buttons: `transition-[background-color,transform]`, 200ms, colour change on hover and `active:scale-[0.98]` on press. No hover lifts, no `transition-all`.
- `.on-dark` on the booking panel turns the focus outline white.

Hero H1: `2rem` phone, `2.5rem` from `sm`, `2.85rem` at `lg`. At 1366×768 the hero **and** the quick-booking bar must fit in the first screen. The portrait height is capped with `lg:h-[min(29rem,calc(100svh-15rem))]`.

## Motion (all turned off under `prefers-reduced-motion`)

One easing curve, `--ease-out: cubic-bezier(0.2, 0.7, 0.2, 1)`; 200ms for feedback, 600ms for entrances. Nothing loops.

- `.reveal`: 12px fade-and-rise as elements enter the screen, run by `RevealObserver` (mounted once in `page.tsx`). Stagger with the `--d` CSS variable.
- `.settle`: the three hero chips fade and rise once on load, after the portrait (500/650/800ms).
- `.sonar`: three ultrasound rings sweep out of the EUS photo twice when it is revealed, then stop.
- `CountUp`: the stats row counts up once. The server HTML holds the final numbers, so they're correct without JavaScript.
- `.journey-line`: the transplant step line fills when the list is revealed.
- Procedure tab content cross-fades (400ms) when the tab changes.
- Floating contact tab slides in from the right edge once the visitor scrolls past half the first screen; labels slide out on hover or keyboard focus.

## Files

| File | What it holds |
|---|---|
| `src/lib/site.ts` | All content and contact details (same structure as Site 1) |
| `src/lib/events.ts` | `openBooking({ concern, location })`: pre-fills the form and scrolls to it. Used by the quick bar, condition cards, procedure tabs and transplant button. |
| `src/components/Header.tsx` | Info bar, sticky header, `Logo` |
| `src/components/Hero.tsx` + `QuickBook.tsx` | Hero and the overlapping booking bar |
| `src/components/Sections.tsx` | Stats, Conditions, EUS spotlight, Transplant, About + awards, FAQ |
| `src/components/ProcedureTabs.tsx` | Tabbed procedures |
| `src/components/Booking.tsx` | Booking panel and form (posts to `/api/appointment`) |
| `src/components/Footer.tsx` | Footer and `FloatingContact` |
| `src/components/Motion.tsx` | `RevealObserver`, `CountUp`, `BookButton` |

## Images (`public/images`)

Client photos: `dr-rinkesh-cutout.png` (hero), `dr-rinkesh.jpg` (About). Unsplash stock: `eus-clinic.jpg` (EUS), `procedure-suite.jpg`, `consultation.jpg`, `eus-imaging.jpg` (procedure tabs), `care-hands.jpg` (transplant), `reception.jpg` (FAQ). No stock person is presented as Dr. Bansal.

## Run

`npm install`, then `npm run dev` (use `-p 3001` if Site 1 is already running on 3000).

## Organ illustrations (condition cards)

- `public/images/organs/{oesophagus,stomach,liver,gallbladder,pancreas,intestine}.jpg`: 560×640 tiles cut from Blausen Medical illustrations on Wikimedia Commons (Blausen.com staff, 2014, CC BY 3.0). The labels and pointer lines are removed.
- **Credit:** CC BY 3.0 requires attribution, so the credit line in the footer disclaimer band must stay as long as these images are used.
- **Originals:** `../assets/organ-illustrations/`.
- **To regenerate or adjust a crop:** edit the boxes in `scripts/crop-organs.mjs`, then run `node scripts/crop-organs.mjs "<path to site 2>" "<path to assets/organ-illustrations>"`. It uses the `sharp` package that Next.js installs.
