import type { Language, Scene as SceneData } from "@/data/types";
import DialogLine from "./DialogLine";

type SceneProps = {
  scene: SceneData;
  language: Language;
};

// One scene: its title between two ornaments, the English subtitle, then the dialog
export default function Scene({ scene, language }: SceneProps) {
  return (
    <section className="not-first:mt-12">
      <h2 className="text-center text-[1.7rem] font-semibold leading-[1.35] text-lang-dark before:mx-3.5 before:align-middle before:text-[1rem] before:text-gold before:content-['❊'] after:mx-3.5 after:align-middle after:text-[1rem] after:text-gold after:content-['❊'] max-sm:text-[1.4rem] max-sm:before:mx-2 max-sm:after:mx-2">
        {scene.title}
      </h2>
      {scene.translation && (
        <div lang="en" className="mt-1.5 text-center text-[0.88rem] leading-[1.6] text-soft-text in-data-[english=hidden]:hidden">
          {scene.translation}
        </div>
      )}
      <ol className="mt-6.5 flex flex-col gap-4">
        {scene.lines.map((line, index) => {
          const speaker = language.characters[line.speaker];
          if (!speaker) throw new Error(`Unknown speaker "${line.speaker}" in scene "${scene.title}"`);
          return <DialogLine key={index} line={line} speaker={speaker} languageCode={language.code} />;
        })}
      </ol>
    </section>
  );
}
