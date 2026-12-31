import Link from "next/link";
import { countLessons } from "@/data/content";
import type { Language } from "@/data/types";
import LanguageEmblem from "@/components/ui/LanguageEmblem";
import { homeContent } from "./content";

type LanguageCardProps = {
  language: Language;
};

export default function LanguageCard({ language }: LanguageCardProps) {
  const tags = [...language.levels.map((level) => level.cefr), `${countLessons(language)} lessons`];

  return (
    <Link
      href={`/${language.slug}`}
      data-language={language.slug}
      className="group flex flex-col gap-[0.9rem] rounded-[14px] border border-t-4 border-card-border border-t-lang bg-card px-[1.4rem] pt-[1.4rem] pb-5 text-ink shadow-card transition duration-200 hover:-translate-y-0.75 hover:shadow-card-hover focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lang"
    >
      <div className="flex items-center gap-[0.85rem]">
        <LanguageEmblem
          slug={language.slug}
          fallback={language.nativeName}
          className="size-11.5 flex-none gap-px rounded-xl bg-lang text-xl text-[#fffdf9]"
          iconClassName="size-[17px] fill-[#fffdf9]"
        />
        <div>
          <span lang={language.code} className="block text-[0.78rem] leading-[1.4] tracking-[0.08em] text-muted">
            {language.nativeName}
          </span>
          <h3 className="text-[1.25rem] font-semibold leading-[1.3]">{language.name}</h3>
        </div>
      </div>

      <p className="text-[0.92rem] leading-[1.6] text-muted">{language.description}</p>

      <span className="flex flex-wrap gap-[0.4rem]">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-lang-soft px-[0.65rem] py-[0.15rem] text-[0.75rem] font-medium text-lang">
            {tag}
          </span>
        ))}
      </span>

      <span className="mt-auto text-[0.9rem] font-semibold text-lang">
        {homeContent.startLearning}{" "}
        <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
