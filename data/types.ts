// Shared content types. Every language provides the same shapes, so one set of
// components can render any language.
//
// In any text field, **double asterisks** mark core vocabulary (shown in bold).

/** CEFR level, from beginner (A1) to proficient (C2) */
export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

/** The light entry for a language: enough for the menu and the language picker */
export type LanguageInfo = {
  /** URL segment, e.g. "turkish" */
  slug: string;
  /** English name, e.g. "Turkish" */
  name: string;
  /** Name in the language itself, e.g. "Türkçe" */
  nativeName: string;
  /** BCP 47 code for lang attributes, e.g. "tr" */
  code: string;
  /** Short line above the title on the language's home page, e.g. "Türkçe Öğreniyorum" */
  tagline: string;
  /** One sentence for the language's card on the home page */
  description: string;
};

/** Everything for one language */
export type Language = LanguageInfo & {
  series: Series;
  ui: LanguageUi;
  characters: Record<string, Speaker>;
  levels: Level[];
  skills: Skill[];
};

/** The story the lessons follow, e.g. "Elif ile Yusuf" */
export type Series = {
  name: string;
  /** Small line above each lesson title, e.g. "Türkçe Diyalog · A1–B2" */
  eyebrow: string;
  /** Line under each lesson title, e.g. "Elif ile Yusuf, 3. bölüm" */
  formatEpisode: (episode: number) => string;
  /** Footer inside the lesson card */
  footer: string;
};

/** Interface text written in the language being learned */
export type LanguageUi = {
  /** Label above the audio player, e.g. "Diyaloğu dinle" */
  listen: string;
  /** Shown by browsers that cannot play audio */
  audioUnsupported: string;
  /** Heading of the practice counter, e.g. "Bu dersi kaç kez çalıştım?" */
  counterTitle: string;
  /** The word for "Tips", e.g. "İpuçları" */
  tips: string;
};

/** A group of lessons with its own page, e.g. Turkish A1 */
export type Level = {
  /** URL segment, e.g. "a1" */
  slug: string;
  cefr: CefrLevel;
  /** Line on the level's card, e.g. "Learn with the dialog" */
  description: string;
  lessons: Lesson[];
};

/** A character in the dialogs */
export type Speaker = {
  /** Name shown above their lines, e.g. "Öğretmen" */
  name: string;
  /** Letter in their avatar */
  initial: string;
  /** Avatar background colour */
  color: string;
  /** Avatar letter colour, when the background is too light for white */
  textColor?: string;
  /** The learner's lines sit on the right, like your own messages in a chat */
  learner?: boolean;
};

export type Lesson<S extends string = string> = {
  /** URL segment, e.g. "unit-1" */
  slug: string;
  /** Episode number in the series */
  episode: number;
  title: string;
  /** The recording's file name in public/audio/<language>/<level>/. The player is hidden until the file exists */
  audio: string;
  /** localStorage key of the practice counter, kept from the old site so counts carry over */
  counterKey: string;
  /** Short introduction above the dialog */
  note: { text: string; translation: string };
  scenes: Scene<S>[];
};

export type Scene<S extends string = string> = {
  title: string;
  /** English version of the title */
  translation?: string;
  lines: Line<S>[];
};

/** One line of dialog */
export type Line<S extends string = string> = {
  /** Key into the language's characters */
  speaker: S;
  /** [Square brackets] mark the words that open a grammar card, one pair for each of grammar.points, in order */
  text: string;
  translation: string;
  grammar: GrammarTag;
  /** The line taken apart word by word, in the order of the line. Names can be left out */
  words?: Word[];
};

/** A word or set phrase of a line, e.g. "Okulda" */
export type Word = {
  /** Exactly as in the line */
  word: string;
  meaning: string;
  /** The stem and endings it is built from, e.g. { form: "-da", meaning: "place ending: in, at" } */
  parts?: { form: string; meaning: string }[];
  /** A sound change or something else worth knowing */
  note?: string;
};

/** The level and grammar point of a line, e.g. { level: "A1", note: "-(I)yor", pattern: true } */
export type GrammarTag = {
  level: CefrLevel;
  note: string;
  /** True when the note is a suffix pattern such as "-(I)yor", shown in a code font */
  pattern?: boolean;
  /** Grammar cards for the words in [square brackets] in the line's text */
  points?: GrammarPoint[];
};

/** What a grammar card says. It explains the grammar; the line already has its own translation. */
export type GrammarPoint = {
  /** The grammar's name, e.g. "Past tense: -DI" */
  title: string;
  /** Only when it differs from the level of the line, e.g. an A1 ending in a B2 line */
  level?: CefrLevel;
  /** The form taken apart, e.g. "al- (get) + -dı (past) + -nız (you)" */
  build: string;
  /** The rule: when to use it and how it changes */
  explanation: string;
  /** A new sentence with the same grammar */
  example: { text: string; translation: string };
};

export type SkillSlug = "pronunciation" | "reading" | "writing" | "listening";

export type Skill = {
  slug: SkillSlug;
  /** English name, e.g. "Pronunciation & Speaking" */
  name: string;
  /** Name in the language, e.g. "Telaffuz ve Konuşma" */
  nativeName: string;
  /** Empty until someone writes tips for this skill */
  tips: Tip[];
};

export type Tip = {
  title: string;
  /** Second name, e.g. "Dropping Sounds" */
  subtitle?: string;
  explanation: string;
  examples: TipExample[];
};

export type TipExample = {
  /** Phrase in the language, e.g. "Ne yapıyorsun?" */
  phrase: string;
  /** Its meaning in English */
  meaning: string;
  /** Labelled forms, e.g. { label: "Fast speech", text: "**Napıyorsun?** The initial…" } */
  forms: { label: string; text: string }[];
};
