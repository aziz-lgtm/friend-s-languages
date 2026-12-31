// One-off: converts the old lesson pages in legacy/turkish/ into typed data files.
//
//   node scripts/extract-lessons.mjs
//
// Writes data/turkish/lessons/<level>/unit-N.ts and data/turkish/lessons/index.ts.
// Writes data/turkish/characters.ts only if it does not exist yet, so hand edits survive.
// Stops with an error on anything it does not recognise, instead of guessing.

import fs from "node:fs";
import path from "node:path";

const LEGACY_DIR = "legacy/turkish";
const LESSONS_DIR = "data/turkish/lessons";
const CHARACTERS_FILE = "data/turkish/characters.ts";
const LEVELS = [
  { slug: "a1", cefr: "A1", folder: "unit-a1" },
  { slug: "a2", cefr: "A2", folder: "unit-a2" },
];
const LEVEL_DESCRIPTION = "Learn with the dialog";
const LEARNER = "yusuf";

const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'", "&nbsp;": " " };

function fail(file, message) {
  throw new Error(`${file}: ${message}`);
}

function decodeEntities(text, file, where) {
  const decoded = text.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (entity) => ENTITIES[entity]);
  if (/&[#\w]+;/.test(decoded)) fail(file, `unknown HTML entity in ${where}: ${text}`);
  return decoded;
}

// Inline HTML to plain text, with <strong> turned into **bold** markers.
function toText(html, file, where) {
  const marked = html.replace(/<strong>([\s\S]*?)<\/strong>/g, "**$1**");
  if (/<\/?[a-z]/i.test(marked)) fail(file, `unexpected markup in ${where}: ${html}`);
  const text = decodeEntities(marked, file, where).replace(/\s+/g, " ").trim();
  if (text.includes("****")) fail(file, `two bold words touch in ${where}: ${html}`);
  return text;
}

function extractLesson(file, slug) {
  const html = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const find = (pattern, what) => {
    const match = html.match(pattern);
    if (!match) fail(file, `${what} not found`);
    return match;
  };

  const [, series, episodeText, title] = find(/<title>(.+?) (\d+): (.+?)<\/title>/, "<title>");
  const episode = Number(episodeText);
  const h1 = find(/<h1>([\s\S]*?)<\/h1>/, "<h1>")[1].trim();
  if (h1 !== title) fail(file, `<h1> "${h1}" differs from <title> "${title}"`);
  const subtitle = find(/<p class="subtitle">([\s\S]*?)<\/p>/, "subtitle")[1].trim();
  if (subtitle !== `${series}, ${episode}. bölüm`) fail(file, `unexpected subtitle "${subtitle}"`);

  const [, audio, audioUnsupported] = find(
    /<audio[^>]*\ssrc="([^"]+)"[^>]*>\s*([\s\S]*?)\s*<\/audio>/,
    "<audio>",
  );
  const [, noteText, noteTranslation] = find(
    /<div class="note">\s*([\s\S]*?)\s*<div class="en" lang="en">([\s\S]*?)<\/div>\s*<\/div>/,
    "note",
  );

  const shared = {
    series,
    eyebrow: find(/<p class="eyebrow">([\s\S]*?)<\/p>/, "eyebrow")[1].trim(),
    listen: find(/<p class="audio-label">([\s\S]*?)<\/p>/, "audio label")[1].trim(),
    audioUnsupported: audioUnsupported.trim(),
    counterTitle: find(/<p class="tasbih-title">([\s\S]*?)<\/p>/, "counter title")[1].trim(),
    footer: find(/<footer>([\s\S]*?)<\/footer>/, "footer")[1].trim(),
  };

  // Avatar colours: a default for every avatar, then rules per speaker.
  // A rule can name several speakers: ".ogretmen .avatar, .satici .avatar{ ... }"
  const defaultColor = find(/\.avatar\{[^}]*?background:(#[0-9a-fA-F]+);/, "default avatar colour")[1];
  const colors = {};
  for (const m of html.matchAll(/([^{}]+)\{ background:(#[0-9a-fA-F]+);(?: color:(#[0-9a-fA-F]+);)? \}/g)) {
    for (const selector of m[1].split(",")) {
      const speaker = selector.trim().match(/^\.([a-z]+) \.avatar$/);
      if (speaker) colors[speaker[1]] = { color: m[2], textColor: m[3] };
    }
  }

  const sceneBlocks = [...html.matchAll(/<section class="scene">([\s\S]*?)<\/section>/g)].map((m) => m[1]);
  if (sceneBlocks.length === 0) fail(file, "no scenes");
  const speakers = [];

  const scenes = sceneBlocks.map((block, sceneIndex) => {
    const where = `scene ${sceneIndex + 1}`;
    const heading = block.match(/<h2>([\s\S]*?)<\/h2>/);
    if (!heading) fail(file, `${where}: no <h2>`);
    const sub = block.match(/<div class="scene-sub en" lang="en">([\s\S]*?)<\/div>/);

    const lineMatches = [
      ...block.matchAll(
        /<li class="line ([a-z]+)">\s*<span class="avatar" aria-hidden="true">([^<]+)<\/span>\s*<div class="bubble">\s*<span class="name">([\s\S]*?)<\/span>\s*<div class="tr">([\s\S]*?)<\/div>\s*<div class="en" lang="en">([\s\S]*?)<\/div>\s*<div class="gram" lang="en"><b>(A1|A2|B1|B2|C1|C2)<\/b>\s*([\s\S]*?)<\/div>\s*<\/div>\s*<\/li>/g,
      ),
    ];
    const liCount = (block.match(/<li\b/g) || []).length;
    if (lineMatches.length !== liCount) fail(file, `${where}: understood ${lineMatches.length} of ${liCount} lines`);

    const lines = lineMatches.map((m, lineIndex) => {
      const lineWhere = `${where}, line ${lineIndex + 1}`;
      const [, speaker, initial, nameHtml, textHtml, translationHtml, level, grammarHtml] = m;
      const code = grammarHtml.trim().match(/^<code>([\s\S]*?)<\/code>$/);
      const grammar = code
        ? { level, note: decodeEntities(code[1], file, lineWhere).trim(), pattern: true }
        : { level, note: toText(grammarHtml, file, `${lineWhere} grammar`) };
      speakers.push({
        id: speaker,
        name: toText(nameHtml, file, `${lineWhere} name`).replaceAll("**", ""),
        initial: initial.trim(),
        ...(colors[speaker] ?? { color: defaultColor }),
      });
      return {
        speaker,
        text: toText(textHtml, file, `${lineWhere} text`),
        translation: toText(translationHtml, file, `${lineWhere} translation`),
        grammar,
      };
    });

    return {
      title: toText(heading[1], file, `${where} title`),
      translation: sub ? toText(sub[1], file, `${where} subtitle`) : undefined,
      lines,
    };
  });

  return {
    lesson: {
      slug,
      episode,
      title: toText(title, file, "title"),
      audio,
      counterKey: find(/const countKey = '([^']+)'/, "counter key")[1],
      note: {
        text: toText(noteText, file, "note"),
        translation: toText(noteTranslation, file, "note translation"),
      },
      scenes,
    },
    shared,
    speakers,
  };
}

const q = JSON.stringify;

function lessonToTs(source, lesson) {
  const out = [
    `// Generated from ${source} by scripts/extract-lessons.mjs`,
    `import type { Lesson } from "@/data/types";`,
    `import type { TurkishSpeaker } from "../../characters";`,
    ``,
    `const lesson: Lesson<TurkishSpeaker> = {`,
    `  slug: ${q(lesson.slug)},`,
    `  episode: ${lesson.episode},`,
    `  title: ${q(lesson.title)},`,
    `  audio: ${q(lesson.audio)},`,
    `  counterKey: ${q(lesson.counterKey)},`,
    `  note: {`,
    `    text: ${q(lesson.note.text)},`,
    `    translation: ${q(lesson.note.translation)},`,
    `  },`,
    `  scenes: [`,
  ];
  for (const scene of lesson.scenes) {
    out.push(`    {`, `      title: ${q(scene.title)},`);
    if (scene.translation) out.push(`      translation: ${q(scene.translation)},`);
    out.push(`      lines: [`);
    for (const line of scene.lines) {
      const g = line.grammar;
      out.push(
        `        {`,
        `          speaker: ${q(line.speaker)},`,
        `          text: ${q(line.text)},`,
        `          translation: ${q(line.translation)},`,
        `          grammar: { level: ${q(g.level)}, note: ${q(g.note)}${g.pattern ? ", pattern: true" : ""} },`,
        `        },`,
      );
    }
    out.push(`      ],`, `    },`);
  }
  out.push(`  ],`, `};`, ``, `export default lesson;`, ``);
  return out.join("\n");
}

// ---- run ----

const allShared = {};
const speakerInfo = new Map(); // id -> { names, initials, colors, lessons }
const levelIndex = [];
let sceneCount = 0;
let lineCount = 0;

for (const level of LEVELS) {
  const folder = path.join(LEGACY_DIR, level.folder);
  const files = fs
    .readdirSync(folder)
    .filter((f) => /^unit-\d+\.html$/.test(f))
    .sort((a, b) => parseInt(a.slice(5), 10) - parseInt(b.slice(5), 10));
  const imports = [];

  for (const fileName of files) {
    const slug = fileName.replace(".html", "");
    const source = `${folder}/${fileName}`.replaceAll("\\", "/");
    const { lesson, shared, speakers } = extractLesson(source, slug);

    for (const [key, value] of Object.entries(shared)) (allShared[key] ??= new Set()).add(value);
    for (const s of speakers) {
      const info = speakerInfo.get(s.id) ?? { names: new Set(), initials: new Set(), colors: new Set(), first: s, lessons: new Set() };
      info.names.add(s.name);
      info.initials.add(s.initial);
      info.colors.add(`${s.color}${s.textColor ? ` / ${s.textColor}` : ""}`);
      info.lessons.add(`${level.slug}/${slug}`);
      speakerInfo.set(s.id, info);
    }
    sceneCount += lesson.scenes.length;
    lineCount += lesson.scenes.reduce((n, scene) => n + scene.lines.length, 0);

    const target = path.join(LESSONS_DIR, level.slug, `${slug}.ts`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, lessonToTs(source, lesson));
    imports.push({ name: `${level.slug}${slug.replace("unit-", "Unit")}`, path: `./${level.slug}/${slug}` });
  }
  levelIndex.push({ ...level, imports });
}

// data/turkish/lessons/index.ts
const indexLines = [
  `// Generated by scripts/extract-lessons.mjs`,
  `import type { Level } from "@/data/types";`,
  ...levelIndex.flatMap((level) => level.imports.map((i) => `import ${i.name} from ${q(i.path)};`)),
  ``,
  `export const levels: Level[] = [`,
  ...levelIndex.flatMap((level) => [
    `  {`,
    `    slug: ${q(level.slug)},`,
    `    cefr: ${q(level.cefr)},`,
    `    description: ${q(LEVEL_DESCRIPTION)},`,
    `    lessons: [${level.imports.map((i) => i.name).join(", ")}],`,
    `  },`,
  ]),
  `];`,
  ``,
];
fs.writeFileSync(path.join(LESSONS_DIR, "index.ts"), indexLines.join("\n"));

// data/turkish/characters.ts (first time only)
if (!fs.existsSync(CHARACTERS_FILE)) {
  const ids = [...speakerInfo.keys()].sort((a, b) => (a === LEARNER ? -1 : b === LEARNER ? 1 : a.localeCompare(b)));
  const charLines = [
    `// Generated by scripts/extract-lessons.mjs, then edited by hand`,
    `import type { Speaker } from "@/data/types";`,
    ``,
    `export const characters = {`,
    ...ids.map((id) => {
      const s = speakerInfo.get(id).first;
      const extra = `${s.textColor ? `, textColor: ${q(s.textColor)}` : ""}${id === LEARNER ? ", learner: true" : ""}`;
      return `  ${id}: { name: ${q(s.name)}, initial: ${q(s.initial)}, color: ${q(s.color)}${extra} },`;
    }),
    `} satisfies Record<string, Speaker>;`,
    ``,
    `export type TurkishSpeaker = keyof typeof characters;`,
    ``,
  ];
  fs.writeFileSync(CHARACTERS_FILE, charLines.join("\n"));
}

// Report
console.log(`lessons: ${levelIndex.reduce((n, l) => n + l.imports.length, 0)}, scenes: ${sceneCount}, lines: ${lineCount}`);
console.log("\nshared text (should be one value each):");
for (const [key, values] of Object.entries(allShared)) console.log(`  ${key}: ${[...values].map((v) => q(v)).join(" | ")}`);
console.log(`\nspeakers: ${speakerInfo.size}`);
for (const [id, info] of speakerInfo) {
  const mixed = info.names.size > 1 || info.initials.size > 1 || info.colors.size > 1;
  if (mixed) {
    console.log(`  DIFFERS ${id}: names=${[...info.names]} initials=${[...info.initials]} colours=${[...info.colors].join(" ; ")} in ${[...info.lessons].join(", ")}`);
  }
}
