import Link from "next/link";

type BackLinkProps = {
  href: string;
  label: string;
};

// "← Label" link at the top of a page, back to the page above it
export default function BackLink({ href, label }: BackLinkProps) {
  return (
    <p className="text-[0.9rem]">
      <Link href={href} className="text-muted transition-colors duration-200 hover:text-accent">
        <span aria-hidden="true">←</span> {label}
      </Link>
    </p>
  );
}
