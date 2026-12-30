import { PageTransition } from "@/components/motion/PageTransition";
import type { Metadata } from "next";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { WorkRows } from "@/components/sections/WorkRows";
import { pageMetadata } from "@/lib/metadata";
import { getWorks } from "@/lib/work";

export const metadata: Metadata = pageMetadata({
  title: "Works — Taisiia Perekos",
  description: "Selected cases of Taisiia Perekos, Web & Mobile UI/UX Designer.",
});

// The list of published cases (drafts too in preview mode) (docs/work.md).
export default async function WorkPage() {
  const works = await getWorks();
  // Drafts are listed in preview mode, but only published cases are counted.
  const published = works.filter((work) => !work.draft).length;

  return (
    <PageTransition>
      <main className="col-start-1 row-start-1 min-w-0 bg-canvas">
        <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-4 pt-8 md:px-8">
          {/* The page title is for screen readers and search engines only. */}
          <h1 className="sr-only">Works</h1>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-caption uppercase text-accent animate-enter">Selected cases</p>
            <p className="shrink-0 whitespace-nowrap text-caption text-ink-muted animate-enter md:text-lead">
              ( {published} )
            </p>
          </div>
          {/* On the first screen the cards follow one another; those below it appear on scroll. */}
          <ScrollReveal>
            <WorkRows works={works} enterDelay={0} />
          </ScrollReveal>
        </div>
      </main>
    </PageTransition>
  );
}
