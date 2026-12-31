import Link from "next/link";

type SectionCardProps = {
  href: string;
  /** Number or symbol on the left of the card */
  marker: string;
  title: string;
  description: string;
};

// A card on a language's page that opens one of its sections: a level or the tips
export default function SectionCard({ href, marker, title, description }: SectionCardProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-[1.1rem] rounded-[14px] border border-card-border bg-card px-[1.4rem] py-[1.2rem] text-ink shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lang"
    >
      <span aria-hidden="true" className="min-w-[2.4rem] text-center text-[1.4rem] font-semibold text-lang">
        {marker}
      </span>
      <div>
        <h2 className="mb-1 text-[1.1rem] font-semibold">{title}</h2>
        <p className="text-[0.9rem] text-muted">{description}</p>
      </div>
    </Link>
  );
}
