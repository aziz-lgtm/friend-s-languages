# Koe

**Learn a language the way people really speak it, from your first words to B2.**

Koe is a free, open-source website for learning languages through short dialog stories. Every lesson is a scene from everyday life: a first day at school, shopping, a family dinner, a trip. You read along, listen, hide the translation when you're ready, and pick up new words one lesson at a time.

## The mission

Koe aims to take a learner from zero to **B2**, the level where you can follow the main ideas of complex speech and text and hold a conversation with native speakers with some fluency.

Getting there takes a lot of good material: dialogs at every level, clear tips, audio, and eventually many languages. No single person can write all of that. That's why Koe is open source. Anyone can help, whether you're a native speaker, a teacher, a learner who spotted a mistake, a voice for the audio, or a developer.

## How a lesson works

- **A story, not a word list.** Each lesson is a dialog between recurring characters, so learners follow people they know from lesson to lesson.
- **The line-by-line translation can be hidden.** Read with the English first, then hide it and test yourself.
- **Every line is labelled.** A tag shows its level (A1–B2) and the grammar it uses, such as `-(I)yor` or `-mAk istemek`, so learners see the structures they are meeting.
- **Key words stand out.** Words from the core vocabulary list are in bold.
- **Narrated audio** for every dialog. Recordings are still being added.
- **A practice counter** remembers how many times you've studied each lesson, saved in your browser.
- **Tips by skill:** Pronunciation & Speaking, Reading, Writing and Listening.

## What's available now

| Language | Lessons | Tips |
|---|---|---|
| Turkish | 12 dialogs from the "Elif ile Yusuf" series (11 in the A1 section, 1 in A2), with grammar from A1 up to B2 | Pronunciation & Speaking (3 tips). Reading, Writing and Listening are waiting for content |

## Project status

Koe is moving from hand-written HTML pages to a **Next.js** app. The work happens one branch at a time, in the order listed in **[ROADMAP.md](ROADMAP.md)**, which also tracks progress.

Until the move is finished, the complete working site is in [`legacy/`](legacy/). Open `legacy/index.html` in a browser to use it.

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

### Folder structure

This is the target layout. Parts of it arrive branch by branch, as listed in the roadmap.

```
app/                         routes (page files stay thin: they only compose components)
  layout.tsx                 font, theme, nav, footer
  globals.css                Tailwind + theme colours (light/dark)
  page.tsx                   /
  [language]/page.tsx        /turkish
  [language]/[level]/…       unit lists and lessons
  [language]/tips/…          skill cards and tips pages
components/                  one component per file, grouped by feature
  ui/  home/  language/  level/  lesson/  tips/
lib/                         small helpers, e.g. the theme script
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
public/audio/turkish/…       lesson recordings (mp3)
scripts/extract-lessons.mjs  one-off converter from the old HTML lessons
legacy/                      the old HTML site, removed when the move is done
```

### A lesson as data

Two dialog lines from `data/turkish/lessons/a1/unit-1.ts`:

```ts
{
  speaker: "yusuf",
  text: "**İyiyim**, **teşekkür ederim**. Benim **ismim** Yusuf. **Bu** da nişanlım Elif.",
  translation: "I’m fine, thank you. My name is Yusuf. And this is my fiancée, Elif.",
  grammar: { level: "A1", note: "possessives" },
},
{
  speaker: "ogretmen",
  text: "Yusuf Bey, **nerede** Türkçe **konuşuyorsunuz**?",
  translation: "Yusuf Bey, where do you speak Turkish?",
  grammar: { level: "A1", note: "-(I)yor", pattern: true },
},
```

- `**double asterisks**` mark core vocabulary and are rendered in bold.
- `pattern: true` marks a grammar note that is a suffix pattern, shown in a code font.
- `speaker` must be one of the language's characters (name, initial and avatar colour, defined once in `characters.ts`). TypeScript rejects a misspelled speaker or an unknown level.

All the shapes are defined in [`data/types.ts`](data/types.ts).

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
- **Check the language.** Fix translations, grammar labels or unnatural phrasing. Native speakers and teachers are especially welcome.
- **Record audio.** Narrate a dialog so learners can listen along.
- **Bring a new language.** Start with a few dialogs and the language entry.
- **Write code.** Pick up the next branch in [ROADMAP.md](ROADMAP.md), fix a bug, or improve accessibility and design.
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
- Data and types live in `.ts` files under `data/`, never inside components.
- `page.tsx` files stay thin: they load data and compose components.
- Style with Tailwind classes and the theme colours from `globals.css`, not separate CSS files.

### Content guidelines

- Write dialogs the way people really talk, not textbook sentences.
- Every line needs a translation and a grammar tag with its CEFR level (A1, A2, B1 or B2).
- Mark core vocabulary in bold with `**…**`.
- Keep characters consistent with earlier lessons in the same series.

## License

Koe is licensed under the [Apache License 2.0](LICENSE). By contributing, you agree that your contributions are licensed under the same terms.
