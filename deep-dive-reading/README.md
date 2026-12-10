# Deep Dive Reading — website prototype

A four-page, bilingual (EN / KR) static site. No build step, no dependencies to install.

## View it

Open `index.html` in a browser, or serve the folder:

```bash
cd deep-dive-reading-gh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Pages

| File | Page | Sections |
| --- | --- | --- |
| `index.html` | 홈 / Home | hero, manifesto, why, how a week works, Kevin, next-step cards |
| `curriculum.html` | 커리큘럼 / Curriculum | Trinity banner, four levels, Roald Dahl track, nonfiction & debate, materials + lightbox, Power 15 |
| `stories.html` | 후기 · 성장 기록 / Stories | six parent voices, live Zoom photo, 2023 → 2026 growth timeline, source links |
| `apply.html` | 수강 안내 · 신청 / Apply | tuition (KRW / EUR blanks), term facts, time zones, Google Form CTA |

The same header, footer, `KR / EN` switch, mobile drawer and language memory (localStorage) run on all four
pages; `aria-current="page"` marks the active nav item. Shared markup (head, header, footer) is duplicated
the way a static site usually does it — edit all four when changing the nav.

## What is inside

```
index.html                  home page
curriculum.html             curriculum page
stories.html                stories & growth page
apply.html                  tuition & application page
assets/css/style.css        the visual system (navy / gold / cream)
assets/js/main.js           EN·KR switch, mobile menu, lightbox, copy-template
assets/fonts/               Playfair Display + Inter (self-hosted woff2)
images/                     logo lockups (transparent PNG), workbook page previews,
                            trinity-bookshelf.jpg, nonfiction-magazine-cover.png,
                            nonfiction-broadsheet.png and covers/ (book cover photos)
```

- **Language**: Korean is the default for first-time visitors (most families are in Korea); the header
  `KR / EN` switch overrides it and remembers the choice in `localStorage`, so it carries across all four
  pages. Every string lives in `data-en` / `data-kr` attributes — edit both sides of a pair. The static markup
  carries the English text; `main.js` applies the chosen language (Korean by default) on load. Page titles and
  descriptions per language sit on `<body data-title-en|kr>` / `data-desc-en|kr`.
- **Ampersands**: Playfair Display draws `&` as a swash, so English headings spell it out as `and`
  (e.g. *English News and Current Affairs*). Small uppercase Inter chips such as `CAUSE & EVIDENCE` keep `&`.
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
- **Nonfiction & Current Affairs programme** (`curriculum.html#nonfiction`, navy-and-gold, right after the
  Program section): the current-affairs, history and nonfiction strand, presented as part of the same
  twelve-week programme rather than a separate course. Two generated editorial visuals
  (`images/nonfiction-magazine-cover.png`, `images/nonfiction-broadsheet.png`), a 4-novel / 3-session rhythm
  strip (`예: 4권 정규 코스 구성 → 원서 ① → 시사·역사 스페셜 1 → …`), four pillars with tag rows, a format
  block and a gold CTA to the Google Form. The “between books” box in the home page’s week section points
  to it. Both languages are carried in `data-en-html` / `data-kr-html`.
- **Korean line breaks**: headings and key copy carry deliberate `<br>` breaks and `&nbsp;` bindings
  (e.g. `선생님&nbsp;한&nbsp;분`, `그&nbsp;한&nbsp;가지입니다`) so no determiner or particle is left stranded at the end
  of a line at 390px or 1440px; `.nb{white-space:nowrap}` keeps parentheticals and currency symbols together.
- **Tuition**: intentionally left blank. The KRW (₩) and EUR (€) slots are placeholder lines in the
  *Term & Tuition* block on `apply.html`; fill in the numbers there (search for `class="blank"`).
- **Images**: the workbook, Power 15 and Charlotte’s Web pages were rendered from the source PDFs at 160 dpi,
  resized to 1000×1414 and lightly compressed. Replace the files in `images/` with the same names to swap content.
- **Contact**: Instagram and Naver Blog links are live; the email and KakaoTalk rows are marked
  "coming soon" and should be filled in when those channels exist.

## Before publishing

1. Fill in tuition (or delete the two currency blocks).
2. Replace the placeholder "coming soon" contact rows.
3. Add a real favicon/OG image if you want link previews on social.
