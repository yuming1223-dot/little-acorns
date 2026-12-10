# Deep Dive Reading — website prototype

A single-page, bilingual (EN / KR) static site. No build step, no dependencies to install.

## View it

Open `index.html` in a browser, or serve the folder:

```bash
cd deep-dive-reading-gh
python3 -m http.server 8000
# then open http://localhost:8000
```

## What is inside

```
index.html                  all page content, both languages inline
assets/css/style.css        the visual system (navy / gold / cream)
assets/js/main.js           EN·KR switch, mobile menu, lightbox, copy-template
assets/fonts/               Playfair Display + Inter (self-hosted woff2)
images/                     logo lockups (transparent PNG), workbook page previews,
                            trinity-bookshelf.jpg and covers/ (book cover photos)
```

- **Language**: Korean is the default for first-time visitors (most families are in Korea); the header
  `KR / EN` switch overrides it and remembers the choice in `localStorage`. Every string lives in
  `data-en` / `data-kr` attributes in `index.html` — edit both sides of a pair. The static markup carries
  the English text; `main.js` applies the chosen language (Korean by default) on load.
- **Korean typography**: `word-break: keep-all` is applied to headings and body copy when `data-lang="kr"`,
  so words break between words, never mid-word.
- **Program**: four levels — Starter (AR 1.0–2.9, 7+ books), Level 1 Foundation (3.0–5.6, 18), Level 2
  Deepening (4.5–6.2, 13), Level 3 Critical Seminar (5.5–7.5+, 8) — shown as a 2×2 grid. All **46+ titles**
  of the archive are printed in full inside each card (two columns on desktop, one on phones), so nothing
  is hidden behind a toggle. Book counts appear in each card’s top-right tag. The shelf keeps growing: new
  titles are added every term, so the Program headline frames it as an *endless bookshelf* rather than a fixed
  total.
- **Endless bookshelf banner**: `images/trinity-bookshelf.jpg` — a generated, editorial Long Room (Trinity
  College Dublin) library image, full-bleed at the top of the Program section, with no caption so the photo
  stands on its own.
- **Book covers**: `images/covers/` holds 22 real cover images, downloaded once and served from the repo
  (no external hotlinking). Ten Roald Dahl covers sit under the special track; inside each of the four level
  cards, 3–4 representative covers (*Starter*: The Magic Finger, The Enormous Crocodile, Mercy Watson to the
  Rescue, Nate the Great · *Level 1*: Charlotte’s Web, The One and Only Ivan, Matilda, Charlie and the
  Chocolate Factory · *Level 2*: Holes, Wonder, Hatchet, Coraline · *Level 3*: The Giver, Tuesdays with Morrie,
  Animal Farm, The Outsiders) fan out above the reading list and spread on hover. Each is normalised to 420px
  wide (smaller originals kept at native size) and shown in a 2:3 frame; the Dahl row becomes a swipeable rail
  on phones.
- **Materials gallery**: two sets, one per book — *Mr. Popper’s Penguins* (4 pages) and *Charlotte’s Web*
  (3 pages). Every page opens in the lightbox.
- **Voices**: 6 cards — four real parent messages (children’s names removed) and two quotes from a
  parent’s published two-year review — followed by the **2.5-year growth timeline** (2023 → 2026): five
  steps from Roald Dahl in G5 to *Tuesdays with Morrie* / *The Curious Incident* in G8, with two links to
  the parent’s original blog posts. Horizontal rail on desktop, vertical rail from 1080px down.
- **Tuition**: intentionally left blank. The KRW (₩) and EUR (€) slots are placeholder lines in the
  *Term & Tuition* block; fill in the numbers in `index.html` (search for `class="blank"`).
- **Images**: the workbook, Power 15 and Charlotte’s Web pages were rendered from the source PDFs at 160 dpi,
  resized to 1000×1414 and lightly compressed. Replace the files in `images/` with the same names to swap content.
- **Contact**: Instagram and Naver Blog links are live; the email and KakaoTalk rows are marked
  "coming soon" and should be filled in when those channels exist.

## Before publishing

1. Fill in tuition (or delete the two currency blocks).
2. Replace the placeholder "coming soon" contact rows.
3. Add a real favicon/OG image if you want link previews on social.
