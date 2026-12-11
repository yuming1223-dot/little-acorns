# Deep Dive Reading — website prototype

A single scrolling page, bilingual (EN / KR), static. No build step, no dependencies to install.

## View it

Open `index.html` in a browser, or serve the folder:

```bash
cd deep-dive-reading-gh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Pages

| File | What it is |
| --- | --- |
| `index.html` | everything, in one scrolling page — hero, manifesto, `#why`, `#week`, `#about` (Kevin), `#program`, `#nonfiction`, `#materials`, `#voices`, `#global` (time zones), `#inquire` (tuition), `#contact` (enquiry) |
| `curriculum.html` | instant redirect → `index.html#program` |
| `stories.html` | instant redirect → `index.html#voices` |
| `apply.html` | instant redirect → `index.html#inquire` |

The page ends on the enquiry block, so the last thing on screen is the form CTA and the footer.

The three redirect files exist only so links made while the site was briefly split into four pages still
land in the right place; nothing is ever shown there for more than an instant.

The header nav jumps to sections on the same page: `왜 딥다이브` → `#why`, `커리큘럼` → `#program`,
`시사·디베이트` → `#nonfiction`, `후기` → `#voices`, `신청` → `#inquire` (the gold button too).
`section[id]{scroll-margin-top:100px}` keeps the section title clear of the sticky header, and
`html{scroll-behavior:smooth}` makes the jump glide. The footer repeats the same five anchors plus
`#contact`.

## What is inside

```
index.html                  the whole page
curriculum.html             redirect → index.html#program
stories.html                redirect → index.html#voices
apply.html                  redirect → index.html#inquire
assets/css/style.css        the visual system (navy / gold / cream)
assets/js/main.js           EN·KR switch, mobile menu, lightbox, copy-template
assets/fonts/               Playfair Display + Inter (self-hosted woff2)
images/                     logo lockups (transparent PNG), workbook page previews,
                            trinity-bookshelf.jpg, nonfiction-magazine-cover.png,
                            nonfiction-broadsheet.png and covers/ (book cover photos)
```

- **Language**: Korean is the default for first-time visitors (most families are in Korea); the header
  `KR / EN` switch overrides it and remembers the choice in `localStorage`. Every string lives in
  `data-en` / `data-kr` attributes — edit both sides of a pair. The static markup
  carries the English text; `main.js` applies the chosen language (Korean by default) on load. Page titles and
  descriptions per language sit on `<body data-title-en|kr>` / `data-desc-en|kr`.
- **Ampersands**: Playfair Display draws `&` as a swash, so English headings spell it out as `and`
  (e.g. *English News and Current Affairs*). Small uppercase Inter chips such as `CAUSE & EVIDENCE` keep `&`.
- **Korean typography**: `word-break: keep-all` is applied to headings and body copy when `data-lang="kr"`,
  so words break between words, never mid-word.
- **Program**: a term runs **sixteen weeks around three books**, with a current-affairs session after each one.
  Four levels — Starter (early chapter books, AR 2.0–3.2), Level 1 Foundation (3.0–5.6), Level 2 Deepening
  (4.5–6.2), Level 3 Critical Seminar (5.5–7.5+) — shown as a 2×2 grid. Every title of the archive is printed
  in full inside each card (two columns on desktop, one on phones), so nothing is hidden behind a toggle.
  **No book counts are shown anywhere**: each card's top-right tag carries an endless mark (`∞`), the list
  labels read *Selected Reading*, and the Program headline frames the shelf as an *endless bookshelf* — new
  titles are added every term. A short **Level & Placement** note under the intro says placement is not
  decided by age or an AR score alone, but by whether a student can read independently, explain key ideas,
  interpret a character and join a group discussion.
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
- **Feedback rhythm**: the week flow is Read → Workbook → Discuss → **Book Wrap-Up**. Written feedback lands
  once per book (*after* each book is finished), not weekly, and the workbook is not marked before class.
  Step 03 of the Question → Prompt → Response example carries a `Sample Response` / `예시 답변` label so the
  illustration is never mistaken for a student’s submitted work.
- **Materials gallery**: two sets, one per book — *Mr. Popper’s Penguins* (4 pages, the last being the
  Power 15 vocabulary cover) and *Charlotte’s Web* (3 pages). Every page opens in the lightbox. The old
  standalone Power 15 block (four sample words: *pompous*, *absent-minded*, *mischief*, *blizzard*) was
  removed — the Power 15 page in the gallery already shows it.
- **Voices**: 6 cards — four real parent messages (children’s names removed) and two quotes from a
  parent’s published two-year review — followed by the **2.5-year growth timeline** (2023 → 2026): five
  steps from Roald Dahl in G5 to *Tuesdays with Morrie* / *The Curious Incident* in G8, with two links to
  the parent’s original blog posts. Horizontal rail on desktop, vertical rail from 1080px down.
- **Nonfiction & Current Affairs programme** (`#nonfiction`, navy-and-gold, right after the
  Program section): the current-affairs, history and nonfiction strand, presented as part of the same
  sixteen-week programme rather than a separate course. Two generated editorial visuals
  (`images/nonfiction-magazine-cover.png`, `images/nonfiction-broadsheet.png`), a 3-book / 3-session rhythm
  strip (`예: 원서 3권 정규 코스 구성 → 원서 1 → 논픽션·시사 1 → …`), four pillars with tag rows, a format
  block and a gold CTA to the Google Form. The “between books” box in the home page’s week section points
  to it. Both languages are carried in `data-en-html` / `data-kr-html`.
- **Korean line breaks**: headings and key copy carry deliberate `<br>` breaks and `&nbsp;` bindings
  (e.g. `선생님&nbsp;한&nbsp;분`, `그&nbsp;한&nbsp;가지입니다`) so no determiner or particle is left stranded at the end
  of a line at 390px or 1440px; `.nb{white-space:nowrap}` keeps parentheticals and currency symbols together.
- **Tuition**: intentionally left blank. The KRW (₩) and EUR (€) slots are placeholder lines in the
  *Term & Tuition* block in `#inquire`; fill in the numbers there (search for `class="blank"`).
- **Images**: the workbook, Power 15 and Charlotte’s Web pages were rendered from the source PDFs at 160 dpi,
  resized to 1000×1414 and lightly compressed. Replace the files in `images/` with the same names to swap content.
- **Contact**: Instagram and Naver Blog links are live; the email and KakaoTalk rows are marked
  "coming soon" and should be filled in when those channels exist.

## Before publishing

1. Fill in tuition (or delete the two currency blocks).
2. Replace the placeholder "coming soon" contact rows.
3. Add a real favicon/OG image if you want link previews on social.
