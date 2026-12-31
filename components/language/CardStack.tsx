import type { ReactNode } from "react";
import { languageContent } from "./content";

type CardStackProps = {
  children: ReactNode;
};

// A column of SectionCards with the "More units coming soon." line under it
export default function CardStack({ children }: CardStackProps) {
  return (
    <>
      <div className="mt-6 grid gap-4">{children}</div>
      <p className="mt-8 text-center text-[0.9rem] text-muted">{languageContent.moreComing}</p>
    </>
  );
}
