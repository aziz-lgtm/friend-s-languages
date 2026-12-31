import type { Skill } from "@/data/types";
import { pronunciationTips } from "./pronunciation";

// The four skills. A skill with no tips yet shows a "coming soon" page.
export const skills: Skill[] = [
  {
    slug: "pronunciation",
    name: "Pronunciation & Speaking",
    nativeName: "Telaffuz ve Konuşma",
    tips: pronunciationTips,
  },
  { slug: "reading", name: "Reading", nativeName: "Okuma", tips: [] },
  { slug: "writing", name: "Writing", nativeName: "Yazma", tips: [] },
  { slug: "listening", name: "Listening", nativeName: "Dinleme", tips: [] },
];
