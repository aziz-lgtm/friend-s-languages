import type { Tip } from "@/data/types";
import TipExample from "./TipExample";

type TipArticleProps = {
  tip: Tip;
  number: number;
  /** Language code of the example phrases, e.g. "tr" */
  languageCode: string;
};

// One numbered tip: title, explanation and examples. Tips after the first get a divider line.
export default function TipArticle({ tip, number, languageCode }: TipArticleProps) {
  return (
    <article className="not-first:mt-[1.4rem] not-first:border-t not-first:border-card-border not-first:pt-[1.4rem]">
      <h3 className="mb-[0.4rem] flex flex-wrap items-center gap-x-[0.6rem] gap-y-[0.35rem] text-[1.05rem] font-semibold leading-[1.4]">
        <span className="inline-flex size-[1.7rem] flex-none items-center justify-center rounded-full bg-lang text-[0.8rem] text-[#fffdf9]">
          {number}
        </span>{" "}
        {tip.title}
        {tip.subtitle && (
          <>
            {" "}
            <span className="font-normal text-muted">({tip.subtitle})</span>
          </>
        )}
      </h3>
      <p className="mb-[0.8rem] text-[0.92rem] text-soft-text">{tip.explanation}</p>
      <div className="flex flex-col gap-[0.6rem]">
        {tip.examples.map((example) => (
          <TipExample key={example.phrase} example={example} languageCode={languageCode} />
        ))}
      </div>
    </article>
  );
}
