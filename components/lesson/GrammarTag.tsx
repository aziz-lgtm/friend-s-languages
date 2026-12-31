import type { GrammarTag as GrammarTagData } from "@/data/types";

type GrammarTagProps = {
  grammar: GrammarTagData;
};

// The label under a dialog line: its CEFR level, then the grammar it shows (a suffix pattern in monospace)
export default function GrammarTag({ grammar }: GrammarTagProps) {
  return (
    <div lang="en" className="mt-2.25 border-t border-card-border pt-1.75 text-[0.8rem] leading-normal text-soft-text">
      <b className="mr-1 font-semibold text-lang-dark">{grammar.level}</b>{" "}
      {grammar.pattern ? <code className="font-mono text-[0.95em]">{grammar.note}</code> : grammar.note}
    </div>
  );
}
