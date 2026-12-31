import { tipsContent } from "./content";

type ComingSoonProps = {
  skillName: string;
};

// Shown on a skill's page until someone writes tips for it
export default function ComingSoon({ skillName }: ComingSoonProps) {
  return <p className="text-center text-muted">{tipsContent.comingSoonText(skillName)}</p>;
}
