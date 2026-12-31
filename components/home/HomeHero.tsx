import { homeContent } from "./content";

export default function HomeHero() {
  return (
    <header className="pt-12 pb-10 text-center">
      <p className="mb-2.5 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-muted">
        {homeContent.eyebrow}
      </p>
      <h1 className="mb-4 text-[clamp(1.9rem,5.5vw,2.8rem)] font-semibold leading-[1.2] tracking-[0.01em]">
        {homeContent.title}
      </h1>
      <p className="mx-auto max-w-[560px] text-[1.05rem] text-muted">{homeContent.intro}</p>
    </header>
  );
}
