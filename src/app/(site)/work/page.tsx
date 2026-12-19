import type { Metadata } from "next";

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
    <main className="col-start-1 row-start-1 min-w-0 bg-canvas">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-4 pt-8 md:px-8">
        <div className="flex flex-col gap-2">
          <p className="text-caption uppercase text-ink-muted">Selected cases</p>
          <h1 className="text-display font-light text-ink">Works</h1>
        </div>
        <WorkCards works={works} />
      </div>
    </main>
  );
}
