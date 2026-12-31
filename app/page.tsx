import HomeHero from "@/components/home/HomeHero";
import LanguageList from "@/components/home/LanguageList";
import { homeContent } from "@/components/home/content";
import Footer from "@/components/ui/Footer";
import { allLanguages } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <main className="mx-auto mt-6 mb-20 w-full max-w-page px-4">
        <HomeHero />
        <LanguageList languages={allLanguages} />
      </main>
      <Footer>{homeContent.footer}</Footer>
    </>
  );
}
