import { PageTransition } from "@/components/motion/PageTransition";
import type { Metadata } from "next";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { RiseWords } from "@/components/sections/RiseWords";
import { WorkCards } from "@/components/sections/WorkCards";
import { pageMetadata } from "@/lib/metadata";
import { getWorks } from "@/lib/work";

export const metadata: Metadata = pageMetadata({
  title: "Works — Taisiia Perekos",
  description: "Selected cases of Taisiia Perekos, Web & Mobile UI/UX Designer.",
});

// The list of published cases (drafts too in preview mode) (docs/work.md).
export default async function WorkPage() {
  const works = await getWorks();

  return (
    <PageTransition>
      <main className="col-start-1 row-start-1 min-w-0 bg-canvas">
        <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-4 pt-8 md:px-8">
          <div className="flex flex-col gap-2">
            <p className="text-caption uppercase text-ink-muted motion-safe:animate-enter">Selected cases</p>
            <h1 aria-label="Works" className="text-display font-light text-ink">
              <RiseWords text="Works" delay={100} step={60} />
            </h1>
          </div>
          {/* On the first screen the cards follow the title; those below it appear on scroll. */}
          <ScrollReveal>
            <WorkCards works={works} reveal enterDelay={1040} />
          </ScrollReveal>
        </div>
      </main>
    </PageTransition>
  );
}
