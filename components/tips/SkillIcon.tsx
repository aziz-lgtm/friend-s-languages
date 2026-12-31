import type { SkillSlug } from "@/data/types";

type SkillIconProps = {
  skill: SkillSlug;
  className?: string;
};

// Line icons for the four skills: speech bubble, open book, pencil, headphones
export default function SkillIcon({ skill, className = "" }: SkillIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {skill === "pronunciation" && (
        <>
          <path d="M4 5h16v11H10l-5 4v-4H4z" />
          <path d="M8 9h8M8 12h5" />
        </>
      )}
      {skill === "reading" && (
        <>
          <path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z" />
          <path d="M12 6v14" />
        </>
      )}
      {skill === "writing" && (
        <>
          <path d="M4 20l4-1L19 8l-3-3L5 16z" />
          <path d="M14 7l3 3" />
        </>
      )}
      {skill === "listening" && (
        <>
          <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
          <rect x="3" y="14" width="4" height="6" rx="1.5" />
          <rect x="17" y="14" width="4" height="6" rx="1.5" />
        </>
      )}
    </svg>
  );
}
