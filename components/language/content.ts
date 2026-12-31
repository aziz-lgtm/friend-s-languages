import { tipsContent } from "@/components/tips/content";

// Text on a language's own page (e.g. /turkish). Names and descriptions come from the language data.
export const languageContent = {
  title: (languageName: string) => `${languageName} Lessons`,
  levelTitle: (languageName: string, levelSlug: string) => `${languageName} ${levelSlug}`,
  tips: {
    marker: "❊",
    title: tipsContent.title,
    description: "Pronunciation, reading, writing and listening",
  },
  moreComing: "More units coming soon.",
  footer: (languageName: string) => `${languageName} Lessons · Koe`,
};
