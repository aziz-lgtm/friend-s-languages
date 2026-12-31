import type { Metadata } from "next";
import { homeContent } from "@/components/home/content";
import NotFoundMessage from "@/components/not-found/NotFoundMessage";
import { notFoundContent } from "@/components/not-found/content";
import PageShell from "@/components/ui/PageShell";

export const metadata: Metadata = { title: notFoundContent.pageTitle };

// Shown for any unknown address, and when a page calls notFound() (unknown language, level, lesson or skill)
export default function NotFound() {
  return (
    <PageShell footer={homeContent.footer}>
      <NotFoundMessage />
    </PageShell>
  );
}
