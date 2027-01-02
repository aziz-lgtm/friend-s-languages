import Link from "next/link";

type BackLinkProps = {
  href: string;
  label: string;
};

// "← Label" button to the page above. It floats while you scroll: PageShell and the lesson's
// toolbar (EnglishToggle) place it. Same look as the Hide/Show English button beside it.
export default function BackLink({ href, label }: BackLinkProps) {
  return (
    <Link
      href={href}
      lang="en"
      className="pointer-events-auto rounded-full border-[1.5px] border-gold bg-card px-4.5 py-2.25 text-[0.88rem] font-medium leading-[1.4] text-lang-dark transition-colors duration-200 hover:border-lang hover:bg-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <span aria-hidden="true">←</span> {label}
    </Link>
  );
}
