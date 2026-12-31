import type { LanguageInfo } from "./types";
import { turkishInfo } from "./turkish/info";

// Light list of languages, without lesson data, so the menu stays small.
// To add a language, add its info here and its content in data/content.ts.
export const languages: LanguageInfo[] = [turkishInfo];
