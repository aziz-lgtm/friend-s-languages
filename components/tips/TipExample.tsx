import { Fragment } from "react";
import type { TipExample as TipExampleData } from "@/data/types";
import RichText from "@/components/ui/RichText";

type TipExampleProps = {
  example: TipExampleData;
  /** Language code of the phrase, e.g. "tr" */
  languageCode: string;
};

// A phrase with its meaning, then its forms side by side (stacked on a phone)
export default function TipExample({ example, languageCode }: TipExampleProps) {
  return (
    <div className="rounded-md border-l-4 border-gold bg-soft px-4 py-[0.8rem] text-[0.9rem]">
      <p className="mb-[0.35rem] text-muted">
        <span lang={languageCode} className="font-semibold text-lang-dark">
          {example.phrase}
        </span>{" "}
        ({example.meaning})
      </p>
      <dl className="grid gap-x-4 gap-y-1 max-sm:gap-0 sm:grid-cols-[minmax(6rem,max-content)_1fr]">
        {example.forms.map((form) => (
          // No wrapper around each pair: dt and dd stay direct children of the grid
          <Fragment key={form.label}>
            <dt className="pt-[0.2rem] text-[0.72rem] uppercase tracking-[0.08em] text-muted max-sm:not-first:mt-[0.4rem]">
              {form.label}
            </dt>
            <dd className="text-soft-text">
              <RichText text={form.text} strongLang={languageCode} strongClassName="font-semibold text-ink" />
            </dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}
