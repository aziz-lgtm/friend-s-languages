import type { Language, Skill } from "@/data/types";
import ComingSoon from "./ComingSoon";
import TipArticle from "./TipArticle";

type SkillTipsProps = {
  language: Language;
  skill: Skill;
};

// The card holding a skill's tips, or the "coming soon" line when it has none yet
export default function SkillTips({ language, skill }: SkillTipsProps) {
  return (
    <section className="rounded-[18px] border border-card-border bg-card px-4 pt-[1.2rem] pb-[1.4rem] shadow-card sm:px-[1.6rem] sm:pt-[1.6rem] sm:pb-[1.8rem]">
      {skill.tips.length > 0 ? (
        skill.tips.map((tip, index) => (
          <TipArticle key={tip.title} tip={tip} number={index + 1} languageCode={language.code} />
        ))
      ) : (
        <ComingSoon skillName={skill.name} />
      )}
    </section>
  );
}
