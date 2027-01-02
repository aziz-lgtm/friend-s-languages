# Koe

**Learn a language the way people really speak it, from your first words to B2.**

Koe is a free, open-source website for learning languages through short dialog stories. Every lesson is a scene from everyday life: a first day at school, shopping, a family dinner, a trip. You read along, hide the translation when you're ready, and pick up new words one lesson at a time.

## The mission

Koe aims to take a learner from zero to **B2**, the level where you can follow the main ideas of complex speech and text and hold a conversation with native speakers with some fluency.

Getting there takes a lot of good material: dialogs at every level, clear tips, audio, and eventually many languages. No single person can write all of that. That's why Koe is open source. Anyone can help, whether you're a native speaker, a teacher, a learner who spotted a mistake, a voice for the audio, or a developer.

## How a lesson works

- **A story, not a word list.** Each lesson is a dialog between recurring characters, so learners follow people they know from lesson to lesson.
- **The line-by-line translation can be hidden.** Read with the English first, then hide it and test yourself.
- **Every line is labelled.** A tag shows its level (A1–B2) and the grammar it uses, such as `-(I)yor` or `-mAk istemek`, so learners see the structures they are meeting.
- **The grammar is one tap away.** Underlined words open a card that explains how the form is built and when to use it. So far only Turkish A1 unit 1 has these cards.
- **Every line can be taken apart.** “Word by word” lists each word with its meaning, and the stem and endings it is built from. This is also only in Turkish A1 unit 1 so far.
- **Key words stand out.** Words from the core vocabulary list are in bold.
- **Audio, once it's recorded.** A lesson shows a player as soon as its recording has been added. There are no recordings yet.
- **A practice counter** remembers how many times you've studied each lesson, saved in your browser.
- **Tips by skill:** Pronunciation & Speaking, Reading, Writing and Listening.

## What's available now

| Language | Lessons | Tips |
|---|---|---|
| Turkish | Dialogs from the "Elif ile Yusuf" series in two sections, A1 and A2, with grammar from A1 up to B2 | Pronunciation & Speaking (3 tips). Reading, Writing and Listening are waiting for content |

## Project status

Koe started as hand-written HTML pages and is now a **Next.js** app. The move was done one branch at a time; **[ROADMAP.md](ROADMAP.md)** records each step and how it was checked. Every page was compared with the old site in Chrome (light and dark themes, desktop and phone widths) before the old HTML was removed.

Next: more lessons, tips for Reading, Writing and Listening, the audio recordings, and more languages. See [Contributing](#contributing).

## Architecture

### Overview

- **Next.js 16** (App Router) with **React 19** and **TypeScript**
- **Static export.** `npm run build` turns every page into plain HTML in `out/`. There is no server, no database and no user accounts, so the site can be hosted for free almost anywhere (GitHub Pages, Netlify, Vercel…). The little that is personal, like the light/dark theme and practice counts, is kept in the browser's `localStorage`.
- **Content is data, not markup.** Lessons, characters and tips are typed TypeScript objects in `data/<language>/`. Pages never hard-code lesson text. Adding a lesson means adding a data file. Adding a language means adding a folder and registering it in `data/languages.ts` and `data/content.ts`.
- **One set of components for every language.** The same lesson, tips and card components render Turkish today and any language added later.
- **Tailwind CSS 4.** The site's colours are theme tokens in `app/globals.css`, each with a light and a dark value. Dark mode follows the theme toggle.

```mermaid
flowchart LR
  data["data/<br/>languages, lessons,<br/>characters, tips"] --> routes["app/<br/>routes with<br/>generateStaticParams"]
  routes --> components["components/<br/>shared UI"]
  components --> build["npm run build"]
  build --> out["out/<br/>static HTML, CSS, JS"]
```

At build time, every route asks the data which pages exist (every language, level, lesson and skill). Next.js then renders each one to a static HTML file.

### Routes

| URL | Page |
|---|---|
| `/` | Language picker |
| `/turkish` | A language's home: level cards and a Tips card |
| `/turkish/a1` | The lessons in one level |
| `/turkish/a1/unit-1` | A lesson |
| `/turkish/tips` | The four skill cards |
| `/turkish/tips/pronunciation` | Tips for one skill |
| anything else | The 404 page (`app/not-found.tsx`) |

### Folder structure

```
app/                         routes (page files stay thin: they only compose components)
  layout.tsx                 font, theme, nav, footer
  globals.css                Tailwind + theme colours (light/dark)
  page.tsx                   /
  [language]/page.tsx        /turkish
  [language]/[level]/…       unit lists and lessons
  [language]/tips/…          skill cards and tips pages
  not-found.tsx              the 404 page
components/                  one component per file, grouped by feature; each folder's content.ts holds its English text
  ui/  home/  language/  level/  lesson/  tips/  not-found/
lib/
  theme.ts                   applies the saved light/dark theme before the first paint
  page-data.ts               finds the language, level, lesson or skill in a URL, or shows the 404 page
  lesson-count.ts            the practice counter's storage (localStorage, kept in step across tabs)
  recordings.ts              checks whether a lesson's recording has been added
data/
  types.ts                   shared types: Language, Lesson, Scene, Line, Tip…
  languages.ts               light list of languages (for the menu)
  content.ts                 every language's full content + lookup helpers
  turkish/                   everything for one language in one folder
    info.ts                  names, language code, tagline, description
    index.ts                 the whole language: series, UI text, characters, levels, skills
    characters.ts            the speakers
    lessons/a1/unit-1.ts …   one file per lesson
    tips/                    tips per skill
public/audio/turkish/a1/…    lesson recordings (mp3)
```

### A lesson as data

A dialog line from `data/turkish/lessons/a1/unit-1.ts`:

```ts
{
  speaker: "ogretmen",
  text: "Yusuf Bey, **nerede** Türkçe [**konuşuyorsunuz**]?",
  translation: "Yusuf Bey, where do you speak Turkish?",
  grammar: {
    level: "A1",
    note: "-(I)yor",
    pattern: true,
    points: [
      {
        title: "Present tense: -(I)yor",
        build: "konuş- (speak) + -uyor (present) + -sunuz (you)",
        explanation: "**-(I)yor** is for what is happening now and for what you do regularly these days. Its first vowel matches the verb: **alıyor**, **geliyor**, **konuşuyor**, **gülüyor**. The **-yor** part never changes. If the verb ends in **a** or **e**, that vowel narrows: **başla-** → **başlıyor**.",
        example: { text: "Her gün Türkçe çalış**ıyorum**.", translation: "I study Turkish every day." },
      },
    ],
  },
},
```

- `**double asterisks**` mark core vocabulary and are rendered in bold.
- `pattern: true` marks a grammar note that is a suffix pattern, shown in a code font.
- `[square brackets]` mark the words that open a grammar card. Each pair needs one entry in `grammar.points`, in the same order; the build stops if the numbers differ. A line without cards needs neither.
- A grammar point can have its own `level` when it differs from the level of the line.
- `words` (left out above) fills the “Word by word” list. It is optional, and follows the order of the line.
- `speaker` must be one of the language's characters (name, initial and avatar colour, defined once in `characters.ts`). TypeScript rejects a misspelled speaker or an unknown level.

One entry of `words`, for the same line:

```ts
words: [
  {
    word: "konuşuyorsunuz",
    meaning: "you speak",
    parts: [
      { form: "konuş-", meaning: "verb stem: speak" },
      { form: "-uyor", meaning: "present tense" },
      { form: "-sunuz", meaning: "personal ending: you, polite or plural" },
    ],
  },
  // …
],
```

- `word` is spelled exactly as in the line. The build stops if it isn't there or is out of order. Names without an ending can be left out.
- `parts` is for words with endings or made of several words. Add a `note` when a sound changes, such as *kitap* → *kitabı*.

All the shapes are defined in [`data/types.ts`](data/types.ts).

## Adding content

Everything below is data. You don't need to touch a component or a route: the build picks up new lessons, levels, tips and languages by itself.

### A lesson

1. Copy an existing lesson, for example `data/turkish/lessons/a1/unit-11.ts`, to the next free name in its level (`unit-12.ts`).
2. Fill in the fields:
   - `slug`: the file name (`"unit-12"`). It becomes the URL `/turkish/a1/unit-12`.
   - `episode`: the episode number in the series, shown under the title.
   - `title`, `note` and the `scenes` with their `lines`. Every line needs a `speaker` from `characters.ts`, a `translation` and a `grammar` tag.
   - `audio`: the recording's file name, e.g. `"elif-ile-yusuf-yeni-ev.mp3"`. Fill it in even if there is no recording yet (see [Audio](#audio)).
   - `counterKey`: a new, unique key such as `"lesson-count:elif-ile-yusuf-yeni-ev"`. Learners' practice counts are saved under it, so never change it once the lesson is live.
3. Import the lesson in `data/turkish/lessons/index.ts` and add it to its level's `lessons` list. The list order is the order on the level page.
4. Run `npm run dev` and open the new page.

A new character goes in `data/turkish/characters.ts` (name, initial, avatar colour). TypeScript then accepts it as a `speaker`.

### A level

Add an entry to `levels` in `data/turkish/lessons/index.ts` with a `slug` (`"b1"`), its `cefr` level, a short `description` for its card, and its lessons in a folder of the same name (`lessons/b1/`). The language page shows a card for every level.

### Tips

Tips live in `data/turkish/tips/`, one file per skill. To fill one of the empty skills, create e.g. `reading.ts` exporting a `Tip[]` (copy the shape of `pronunciation.ts`), and use it instead of `tips: []` in `data/turkish/tips/index.ts`. A skill with no tips shows a "coming soon" page.

### Audio

Recordings go in `public/audio/<language>/<level>/`, named after the lesson's `audio` field. For example, `audio: "elif-ile-yusuf-ilk-ders.mp3"` in `data/turkish/lessons/a1/unit-1.ts` is played from `public/audio/turkish/a1/elif-ile-yusuf-ilk-ders.mp3`. Use MP3, and keep files small (mono, around 64 kbps is plenty for speech).

A lesson without a recording shows no player. Once its file is in place, the player appears after the next `npm run build`, or when you refresh the page in `npm run dev`.

### A language

1. Copy `data/turkish/` to a folder named after the language (`data/french/`) and replace its content: `info.ts` (slug, names, BCP 47 code, tagline, description), `index.ts` (series, interface text in the language, levels, skills), `characters.ts`, the lessons and the tips.
2. Register it in two lists: its info in `data/languages.ts` (for the menu and the home page) and its full content in `data/content.ts` (for the pages).
3. Give it its colours: in `app/globals.css`, copy the `[data-language="turkish"]` rule and change the slug and colours. Without the rule, its pages use the site's gold.
4. Optional: an emblem. Add a case to `components/ui/LanguageEmblem.tsx` (Turkish uses the crescent and star). Until then the emblem shows the first letter of the language's name.

The language then appears in the menu and on the home page, and all its pages are built.

## Getting started

You need **Node.js 20.9 or newer**.

```bash
git clone https://github.com/aziz-lgtm/friend-s-languages.git
cd friend-s-languages
npm install
npm run dev      # start the site at http://localhost:3000
npm run lint     # check the code
npm run build    # build the static site into out/
```

## Contributing

Every contribution moves the mission forward, big or small.

### Ways to help

- **Write content.** New dialogs, more levels, or tips for Reading, Writing and Listening (those pages are waiting).
- **Check the language.** Fix translations, grammar labels, grammar cards or unnatural phrasing. Native speakers and teachers are especially welcome.
- **Record audio.** Narrate a dialog so learners can listen along.
- **Bring a new language.** Start with a few dialogs and the language entry.
- **Write code.** Fix a bug, pick up an [open issue](https://github.com/aziz-lgtm/friend-s-languages/issues), or improve accessibility and design.
- **Report problems.** [Open an issue](https://github.com/aziz-lgtm/friend-s-languages/issues) for anything wrong, from a typo to a broken page.

### Workflow

1. **Open or comment on an [issue](https://github.com/aziz-lgtm/friend-s-languages/issues)** to say what you'll work on, so two people don't do the same thing.
2. **Fork the repo and create a branch** from `main`, named by type: `feat/…`, `fix/…`, `content/…` or `docs/…`.
3. **Keep the change focused.** One feature, one fix or one lesson per pull request.
4. **Check before you push:** `npm run lint` and `npm run build` must both pass.
5. **Open a pull request** that explains what changed and why. For content, say which language and level it targets.

### Code conventions

- TypeScript everywhere.
- One component per `.tsx` file, inside `components/<feature>/`. Generic pieces go in `components/ui/`.
- Data and types live in `.ts` files under `data/`, never inside components. Interface text lives in each feature's `content.ts`.
- `page.tsx` files stay thin: they load data and compose components.
- Style with Tailwind classes and the theme colours from `globals.css`, not separate CSS files.

### Content guidelines

- Write dialogs the way people really talk, not textbook sentences.
- Every line needs a translation and a grammar tag with its CEFR level (A1, A2, B1 or B2).
- Mark core vocabulary in bold with `**…**`.
- A grammar card explains the grammar and doesn't repeat the line's translation. Give each ending a card the first time it appears in a lesson.
- Keep characters consistent with earlier lessons in the same series.

## License

Koe is licensed under the [Apache License 2.0](LICENSE). By contributing, you agree that your contributions are licensed under the same terms.
