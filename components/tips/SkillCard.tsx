import Link from "next/link";
import type { Skill } from "@/data/types";
import { tipsContent } from "./content";
import SkillIcon from "./SkillIcon";

type SkillCardProps = {
  skill: Skill;
  href: string;
};

// One skill on the tips page. A skill without tips yet is greyed out but still opens its page.
export default function SkillCard({ skill, href }: SkillCardProps) {
  const hasTips = skill.tips.length > 0;

  return (
    <Link
      href={href}
      className="flex flex-col items-start gap-[0.55rem] rounded-xl border-[1.5px] border-transparent bg-soft p-4 text-ink transition duration-200 hover:-translate-y-0.5 hover:border-lang hover:shadow-tile focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <span
        className={`flex size-9 items-center justify-center rounded-[10px] text-[#fffdf9] ${hasTips ? "bg-lang" : "bg-muted"}`}
      >
        <SkillIcon skill={skill.slug} className="size-5" />
      </span>
      <span className={`text-[0.92rem] font-semibold leading-[1.35] ${hasTips ? "" : "text-muted"}`}>
        {skill.name}
      </span>
      <span className="text-[0.75rem] leading-[1.3] text-muted">
        {hasTips ? tipsContent.tipCount(skill.tips.length) : tipsContent.comingSoon}
      </span>
    </Link>
  );
}
