import { notFound } from "next/navigation";
import { getLanguage } from "@/data/content";
import type { Language } from "@/data/types";

// Look up the content a route's params point to. A slug with no content shows the 404 page.

export function requireLanguage(slug: string): Language {
  return getLanguage(slug) ?? notFound();
}
