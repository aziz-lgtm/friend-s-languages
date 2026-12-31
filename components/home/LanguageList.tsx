import type { Language } from "@/data/types";
import { homeContent } from "./content";
import LanguageCard from "./LanguageCard";

type LanguageListProps = {
  languages: Language[];
};

export default function LanguageList({ languages }: LanguageListProps) {
  return (
    <section aria-labelledby="languages-title">
      <div className="mb-[1.4rem] text-center">
        <h2 id="languages-title" className="text-[1.3rem] font-semibold">
          {homeContent.languagesTitle}
        </h2>
        <p className="mt-[0.2rem] text-[0.92rem] text-muted">{homeContent.languagesIntro}</p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,340px))] justify-center gap-4">
        {languages.map((language) => (
          <LanguageCard key={language.slug} language={language} />
        ))}
      </div>

      <p className="mt-8 text-center text-[0.9rem] text-muted">{homeContent.moreComing}</p>
    </section>
  );
}
