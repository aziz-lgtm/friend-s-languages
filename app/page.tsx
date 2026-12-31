import HomeHero from "@/components/home/HomeHero";
import LanguageList from "@/components/home/LanguageList";
import { homeContent } from "@/components/home/content";
import PageShell from "@/components/ui/PageShell";
import { allLanguages } from "@/data/content";

export default function HomePage() {
  return (
    <PageShell footer={homeContent.footer}>
      <HomeHero />
      <LanguageList languages={allLanguages} />
    </PageShell>
  );
}
