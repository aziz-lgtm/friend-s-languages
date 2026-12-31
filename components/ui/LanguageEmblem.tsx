import CrescentStar from "./CrescentStar";

type LanguageEmblemProps = {
  slug: string;
  /** Shown when a language has no emblem yet */
  fallback: string;
  className?: string;
  iconClassName?: string;
};

// Each language's emblem. A new language shows the first letter of its name until it gets one.
export default function LanguageEmblem({ slug, fallback, className = "", iconClassName = "" }: LanguageEmblemProps) {
  switch (slug) {
    case "turkish":
      return <CrescentStar className={className} iconClassName={iconClassName} />;
    default:
      return (
        <span aria-hidden="true" className={`flex items-center justify-center font-semibold ${className}`}>
          {fallback.charAt(0)}
        </span>
      );
  }
}
