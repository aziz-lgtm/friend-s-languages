import Link from "next/link";
import { notFoundContent } from "./content";

// The 404 message, laid out like the home page heading, with a link back home
export default function NotFoundMessage() {
  return (
    <header className="pt-12 pb-10 text-center">
      <p className="mb-2.5 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-muted">
        {notFoundContent.eyebrow}
      </p>
      <h1 className="mb-4 text-[clamp(1.9rem,5.5vw,2.8rem)] font-semibold leading-[1.2] tracking-[0.01em]">
        {notFoundContent.title}
      </h1>
      <p className="mx-auto mb-8 max-w-140 text-[1.05rem] text-muted">{notFoundContent.intro}</p>
      <Link
        href="/"
        className="inline-block rounded-full border-[1.5px] border-gold bg-card px-5.5 py-2.25 text-[0.92rem] font-medium text-accent-text transition-colors duration-200 hover:border-accent hover:bg-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span aria-hidden="true">←</span> {notFoundContent.backHome}
      </Link>
    </header>
  );
}
