import type { Tip } from "@/data/types";

export const pronunciationTips: Tip[] = [
  {
    title: "Elision",
    subtitle: "Dropping Sounds",
    explanation:
      "In fast, natural Turkish, native speakers frequently drop sounds—especially vowels or weak consonants—to make speaking smoother.",
    examples: [
      {
        phrase: "Ne yapıyorsun?",
        meaning: "What are you doing?",
        forms: [
          { label: "Formal", text: "Ne-ya-pı-yor-sun?" },
          {
            label: "Fast speech",
            text: '**Napıyorsun?** The initial "e" and "y" blend together, and it often just sounds like "napiyon".',
          },
        ],
      },
      {
        phrase: "Nerede?",
        meaning: "Where?",
        forms: [{ label: "Fast speech", text: '**Nerde?** The second "e" is dropped.' }],
      },
    ],
  },
  {
    title: "Linking Consonants to Vowels",
    subtitle: "Catenation",
    explanation:
      "When a Turkish word ends in a consonant and the next word starts with a vowel, native speakers blend them together so there is no pause.",
    examples: [
      {
        phrase: "Akşam oldu",
        meaning: "It became evening",
        forms: [
          {
            label: "Sounds like",
            text: '**Ak-şa-mol-du** Instead of pausing between akşam and oldu, the "m" at the end of akşam glides directly into the "o" of oldu.',
          },
        ],
      },
    ],
  },
  {
    title: "Vowel Assimilation",
    subtitle: "Blending Vowels",
    explanation:
      "If two words meet where one ends in a vowel and the next starts with a vowel, they often merge or stretch into a single flowing sound rather than pausing between them.",
    examples: [
      {
        phrase: "Ne ediyorsun?",
        meaning: "What are you doing / how are you?",
        forms: [
          {
            label: "Fast speech",
            text: 'Often melts together into **Nediyorsun?** or **N\'oluyor?** (from Ne oluyor? meaning "What is happening?").',
          },
        ],
      },
    ],
  },
];
