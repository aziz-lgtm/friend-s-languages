import type { Language } from "@/data/types";
import { characters } from "./characters";
import { turkishInfo } from "./info";
import { levels } from "./lessons";
import { skills } from "./tips";

export const turkish: Language = {
  ...turkishInfo,
  series: {
    name: "Elif ile Yusuf",
    eyebrow: "Türkçe Diyalog · A1–B2",
    formatEpisode: (episode) => `Elif ile Yusuf, ${episode}. bölüm`,
    footer: "Elif ile Yusuf · İstanbul teması",
  },
  ui: {
    listen: "Diyaloğu dinle",
    audioUnsupported: "Tarayıcınız audio etiketini desteklemiyor.",
    counterTitle: "Bu dersi kaç kez çalıştım?",
    tips: "İpuçları",
  },
  characters,
  levels,
  skills,
};
