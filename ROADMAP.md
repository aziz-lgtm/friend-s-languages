# ROADMAP: Koe language lessons → React + Next.js

This moves the site from hand-written static HTML to **Next.js (App Router) + React + TypeScript + Tailwind CSS**.
The work is split into branches, and they are built **in the order below**. Each branch starts from an up-to-date `main` and is merged back into `main` before the next one begins.

**Status: done.** All 11 branches are merged, and the old HTML site has been removed. The sections below record how it was built and checked.

## Starting point (the old site, kept in `legacy/` until branch 11)

| What | Now |
|---|---|
| Pages | `index.html`: language picker with one card (Turkish)<br>`turkish/index.html`: Turkish home with three cards (A1, A2, Tips)<br>`turkish/unit-a1/index.html`, `turkish/unit-a2/index.html`: unit lists<br>12 lesson pages (`turkish/unit-a1/unit-1…11.html`, `turkish/unit-a2/unit-1.html`)<br>`turkish/tips/index.html`: four skill cards, plus one page per skill (only Pronunciation & Speaking has content) |
| Content | 12 "Elif ile Yusuf" dialogs: 27 scenes, 668 lines, ~25 characters. Each line has Turkish (key words in bold), English, and a grammar tag (level A1–B2 plus a note). 3 pronunciation tips |
| Styling | ~520 lines of CSS copied into every page, with light/dark colour variables |
| Behaviour | Dark-mode toggle, hamburger menu, Hide/Show English, a lesson counter saved in `localStorage` |
| Gaps | `theme.js` and the `.mp3` audio files are not in the folder. The A2 list labels its only lesson "Elif ile Yusuf 11", but the page is episode 15 |
| Git | This folder has no repository of its own yet. Branch 1 creates one |

## Target stack

- **Next.js** (latest), set up with the default **`create-next-app`** options: TypeScript, ESLint, **Tailwind CSS**, App Router, `@/*` import alias
- **Static export** (`output: 'export'`): every page is pre-built, so it can be hosted anywhere with no server. Next.js does not support the starter's `cacheComponents` and `partialPrefetching` options with static export, so they are switched off
- **Styling:** Tailwind classes in the components, with no separate CSS file per component. The site's colours (cream, ink, gold, muted, card, Turkish red…) become Tailwind theme colours in `app/globals.css`, each with a light and a dark value, so classes like `bg-card` or `text-tr-red` switch with the theme. Tailwind's `dark:` variant follows the theme toggle (`data-theme` on `<html>`), not only the system setting
- **Font:** Poppins via `next/font`
- **Content** stored as typed data (`.ts`), not markup, so all lessons share one set of components, and adding a language means adding data

## Routes

| URL | Page | Replaces |
|---|---|---|
| `/` | Language picker | `index.html` |
| `/turkish` | Turkish home: A1, A2 and Tips cards | `turkish/index.html` |
| `/turkish/a1`, `/turkish/a2` | Unit list | `turkish/unit-a1/index.html`, `turkish/unit-a2/index.html` |
| `/turkish/a1/unit-1` … | Lesson | `turkish/unit-a1/unit-1.html` … |
| `/turkish/tips` | Four skill cards | `turkish/tips/index.html` |
| `/turkish/tips/pronunciation`, `/reading`, `/writing`, `/listening` | Tips for one skill | `turkish/tips/*.html` |

## Folder structure (end state)

```
app/
  layout.tsx                          root layout: font, theme, nav, footer
  globals.css                         Tailwind import + theme colours (light/dark) + dark variant
  page.tsx                            /                      language picker
  [language]/layout.tsx               builds one set of pages per language; marks the section so it takes the language colour
  [language]/page.tsx                 /turkish               A1, A2, Tips cards
  [language]/[level]/page.tsx         /turkish/a1            unit list
  [language]/[level]/[unit]/page.tsx  /turkish/a1/unit-1     lesson
  [language]/tips/page.tsx            /turkish/tips          skill cards
  [language]/tips/[skill]/page.tsx    /turkish/tips/reading  tips for one skill
  not-found.tsx                       the 404 page, for unknown addresses and for notFound()
components/                           every component styled with Tailwind classes
  ui/        SiteNav, ThemeToggle, PageShell, Footer, BackLink, RichText, CrescentStar, LanguageEmblem, TulipRow
  home/      HomeHero, LanguageList, LanguageCard, content.ts
  language/  LanguageHero, SectionList, SectionCard, CardStack, content.ts
  level/     UnitList (unit cards reuse SectionCard), content.ts
  lesson/    LessonShell, TilePattern, LessonBanner, AudioPlayer, LessonNote, EnglishToggle,
             LessonStory, Scene, DialogLine, GrammarTag, LessonCounter, content.ts
  tips/      SkillGrid, SkillCard, SkillIcon, SkillTips, TipArticle, TipExample, ComingSoon, content.ts
  not-found/ NotFoundMessage, content.ts
lib/
  theme.ts                            theme storage key + the script that applies the theme before first paint
  page-data.ts                        finds the language, level, lesson or skill a URL points to, or shows the 404 page
  lesson-count.ts                     reads and saves a lesson's study count in localStorage, shared across tabs
data/
  types.ts                            Language, Level, Lesson, Scene, Line, Speaker, Skill, Tip
  navigation.ts                       links in the site menu (Home + one per language)
  languages.ts                        light list of languages, no lesson data (used by the menu)
  content.ts                          full content of every language + lookup helpers for the routes
  turkish/                            everything for one language lives in its own folder
    info.ts                           name, native name, code, tagline, description
    index.ts                          the whole language: series, UI text, characters, levels, skills
    characters.ts                     speakers: name, initial, avatar colour
    lessons/a1/unit-1.ts …            one file per lesson
    lessons/a2/unit-1.ts
    lessons/index.ts                  the levels and their lessons
    tips/pronunciation.ts             the three pronunciation tips
    tips/index.ts                     the four skills, and which have content
public/audio/turkish/a1/, public/audio/turkish/a2/   mp3 files (to be added)
next.config.ts                        static export + Tailwind loader (@tailwindcss/turbopack)
tsconfig.json, eslint.config.mjs, package.json
```

## Branches

### 1. `chore/setup-nextjs`
- `git init` in this folder. The first commit on `main` holds this roadmap and the current HTML site.
- Create the Next.js app with the default `create-next-app` options (TypeScript, ESLint, Tailwind, App Router)
- Move the old HTML site into `legacy/` to compare against during the migration
- Set up Poppins with `next/font`, and static export in `next.config.ts`
- Replace the starter page with a placeholder home page
- **Done when:** `npm run dev` serves the placeholder, and `npm run lint` and `npm run build` pass

### 2. `feat/theme-and-layout`
- Add the colour tokens (light + dark) as Tailwind theme colours in `globals.css`, and point the `dark:` variant at `data-theme`
- Root layout with `SiteNav` (brand, Home, Turkish Lessons, hamburger below 1280px like the old site; Escape or a link click closes it)
- `Footer` component that each page renders with its own text, as on the old site (lesson pages keep their footer inside the lesson card)
- A section's accent colour and background glow are CSS variables: gold by default, switched to Turkish red in branch 5
- `ThemeToggle`: same `koe-theme` key in `localStorage`, follows the system setting by default, and a small inline script stops the wrong theme flashing on load (this replaces the missing `theme.js`)
- **Done when:** the theme survives a reload, the menu opens and closes, and both themes match the old pages

### 3. `feat/content-data`
- Write the types in `data/types.ts` and the language list in `data/languages.ts`
- Write `scripts/extract-lessons.mjs` and run it once to turn the 12 HTML lessons into `data/turkish/lessons/**.ts` (title, episode, subtitle, audio file, note, scenes, lines, grammar tags)
- Bold words are kept as `**word**` markers and rendered as `<strong>` by a small helper, so no raw HTML is injected
- `data/turkish/characters.ts` holds every speaker's display name, initial and avatar colour
- `data/turkish/tips/` holds the three pronunciation tips and the list of four skills
- **Done when:** the data type-checks, and the counts match the old pages (12 lessons, 27 scenes, 668 lines, 3 tips)
- **Result:** counts match, and a line-by-line comparison with the old pages in Chrome found no differences in titles, notes, scenes, speakers, text, translations, grammar tags or the 1,152 bold words

### 4. `feat/home-page`
- `/`: hero ("The place for learning languages") and a `LanguageCard` for each entry in `data/languages.ts`
- **Done when:** the page matches `legacy/index.html` and the Turkish card opens `/turkish`
- **Result:** every measured element (headings, intro, card, emblem, tags, footer) has the same position, size and colour as the old page in light, dark and phone views; the card's tags come from the data (levels + lesson count)

### 5. `feat/language-page`
- `/[language]` with `generateStaticParams` (only `turkish` for now)
- Hero, then three `SectionCard`s: Turkish A1, Turkish A2, Tips
- Every page under `/turkish` switches the accent colour and background glow to Turkish red
- **Done when:** the page matches `legacy/turkish/index.html` and each card opens the right page
- **Result:** same positions, sizes and colours as the old page in light, dark and phone views. The red switch is pure CSS (`:has()` on `<html>`), so it is right from the first paint and also when moving between pages without a reload. The cards link to `/turkish/a1`, `/turkish/a2` and `/turkish/tips`, which branches 6 and 7 build

### 6. `feat/tips-pages`
- `/[language]/tips`: the four `SkillCard`s (Pronunciation & Speaking, Reading, Writing, Listening), each opening its own page
- `/[language]/tips/[skill]`: `TipArticle` and `TipExample` for skills with content, and `ComingSoon` for the rest. Each page has a back link
- **Done when:** all five pages match `legacy/turkish/tips/` and the back links work
- **Result:** 470 of 500 measurements match the old pages (light, dark, 1400px, 601px, 600px and 375px). The 30 that differ are expected: the "←" in back links is drawn 12% larger (Next.js scales its fallback font, and Poppins has no arrow), and "Dinleme" is now capitalised the Turkish way (DİNLEME). Also fixed: the background glow repeated every screen height on long pages (`h-full` on `<html>` from the starter); it now spans the whole page as on the old site

### 7. `feat/level-pages`
- `/[language]/[level]` for `a1` and `a2`
- The unit list is built from the lesson data, so titles always match the lessons (this fixes the "Elif ile Yusuf 11" label on A2)
- **Done when:** `/turkish/a1` lists 11 units, `/turkish/a2` lists 1, and every card opens the right lesson
- **Result:** both pages match `legacy/turkish/unit-a1/` and `unit-a2/` in light, dark and phone views. Cards are numbered from 1 within each level, so the A2 card now reads "1 · Elif ile Yusuf 1" (it said 11). The cards link to `/turkish/<level>/unit-N`, which branch 8 builds

### 8. `feat/lesson-page`
- `/[language]/[level]/[unit]` for all 12 lessons
- `LessonBanner`, `AudioPlayer` (same settings: loop, no download, `preload="none"`), `LessonNote`, `Scene` (title + English subtitle), `DialogLine` (avatar, bubble, name, Turkish, English, grammar tag; the learner, Yusuf, speaks from the right), `TulipRow`
- Per-page `<title>` from the lesson data
- **Done when:** each of the 12 lessons matches its legacy page side by side, in both themes and on a phone-width screen
- **Result:** 25,110 of 25,120 measurements match the old pages (12 lessons; light, dark, 1400px, 601px, 600px and 375px; every line, avatar, bubble, grammar tag and scene title). The 10 that differ are the seller (`satici`) avatar in A1 unit 10, now teal as decided below. The toggle and the counter (branches 9 and 10) were left out of the comparison. One change on purpose: the old lesson pages pushed the menu bar 48px lower than on the other pages; it now stays in the same place on every page, and the card starts 2–3px higher

### 9. `feat/english-toggle`
- `EnglishToggle`: sticky "Hide English / Show English" button that hides every English line and scene subtitle on the page
- **Done when:** the toggle works on every lesson and stays reachable while scrolling
- **Result:** on all 12 lessons the button, and the page with English hidden, measure the same as the old pages (light, dark, four widths); it stays 12px from the top while scrolling. Hiding is pure CSS (`in-data-[english=hidden]:hidden`), so the lesson text stays server-rendered

### 10. `feat/lesson-counter`
- `LessonCounter`: +1, Undo, and Reset (asks for confirmation)
- Keeps the old `localStorage` keys (`lesson-count:elif-ile-yusuf-…`), so counts carry over when the new site runs on the same address as the old one
- **Done when:** counts survive a reload and each lesson keeps its own count
- **Result:** on all 12 lessons the counter measures the same as the old one (light, dark, four widths). Tested in Chrome: +1 saves to the old key and survives a reload, Undo stops at 0, Reset asks first, each lesson has its own count, and a second open tab updates too. The count is read with `useSyncExternalStore` (`lib/lesson-count.ts`), so the server page shows 0 and the saved count appears without a hydration warning

### 11. `chore/cleanup-and-release`
- Delete `legacy/`
- Add `not-found.tsx` and page metadata
- Update the README to match the finished app: how to add a lesson, a language or tips, and where audio files go
- Final `npm run lint` and `npm run build`, then check the exported site
- **Done when:** the build is clean and no old HTML is left
- **Result:** `legacy/` is gone, and so is `scripts/extract-lessons.mjs`, which only read it (it is in the git history; the lesson files are now edited by hand). The 404 page uses the home page's heading style, with a link home, in both themes. Lint, type check and a clean build pass; the export has 23 HTML pages, each opens in Chrome with its own title and no errors, and unknown addresses get the 404 page. The README now explains how to add a lesson, a level, tips, audio and a language

## How each branch is finished

1. Branch from the latest `main`.
2. Build only that branch's scope.
3. `npm run lint` and `npm run build` must pass, and the new pages are checked in the browser against `legacy/`.
4. Merge into `main` (`--no-ff`, so each branch shows as one unit in history).
5. Tick it off below.

## Progress

- [x] 1. `chore/setup-nextjs`
- [x] 2. `feat/theme-and-layout`
- [x] 3. `feat/content-data`
- [x] 4. `feat/home-page`
- [x] 5. `feat/language-page`
- [x] 6. `feat/tips-pages`
- [x] 7. `feat/level-pages`
- [x] 8. `feat/lesson-page`
- [x] 9. `feat/english-toggle`
- [x] 10. `feat/lesson-counter`
- [x] 11. `chore/cleanup-and-release`

## Decisions made in this plan (easy to change)

- **Routes are per language** (`/[language]/…`), so a second language is added through data, not new page files.
- **Nav:** Home and Turkish Lessons. Each new language adds a link.
- **Tips:** only Pronunciation & Speaking has content. Reading, Writing and Listening show a "coming soon" page until their content exists.
- **Audio:** a lesson shows its player only when `public/audio/<language>/<level>/<file>.mp3` exists. There are no recordings yet.
- **Avatar colours:** the shop seller (`satici`) used two colours on the old pages (teal in A1 units 3 and 8, blue in unit 10); it is teal everywhere now.
