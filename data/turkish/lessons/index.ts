// The levels of the Turkish course and the lessons in each, in order
import type { Level } from "@/data/types";
import a1Unit1 from "./a1/unit-1";
import a1Unit2 from "./a1/unit-2";
import a1Unit3 from "./a1/unit-3";
import a1Unit4 from "./a1/unit-4";
import a1Unit5 from "./a1/unit-5";
import a1Unit6 from "./a1/unit-6";
import a1Unit7 from "./a1/unit-7";
import a1Unit8 from "./a1/unit-8";
import a1Unit9 from "./a1/unit-9";
import a1Unit10 from "./a1/unit-10";
import a1Unit11 from "./a1/unit-11";
import a2Unit1 from "./a2/unit-1";
import a2Unit2 from "./a2/unit-2";
import a2Unit3 from "./a2/unit-3";
import a2Unit4 from "./a2/unit-4";
import a2Unit5 from "./a2/unit-5";
import a2Unit6 from "./a2/unit-6";
import a2Unit7 from "./a2/unit-7";
import a2Unit8 from "./a2/unit-8";
import a2Unit9 from "./a2/unit-9";
import a2Unit10 from "./a2/unit-10";
import a2Unit11 from "./a2/unit-11";
import a2Unit12 from "./a2/unit-12";
import a2Unit13 from "./a2/unit-13";
import a2Unit14 from "./a2/unit-14";

export const levels: Level[] = [
  {
    slug: "a1",
    cefr: "A1",
    description: "Learn with the dialog",
    lessons: [a1Unit1, a1Unit2, a1Unit3, a1Unit4, a1Unit5, a1Unit6, a1Unit7, a1Unit8, a1Unit9, a1Unit10, a1Unit11],
  },
  {
    slug: "a2",
    cefr: "A2",
    description: "Learn with the dialog",
    lessons: [a2Unit1, a2Unit2, a2Unit3, a2Unit4, a2Unit5, a2Unit6, a2Unit7, a2Unit8, a2Unit9, a2Unit10, a2Unit11, a2Unit12, a2Unit13, a2Unit14],
  },
];
