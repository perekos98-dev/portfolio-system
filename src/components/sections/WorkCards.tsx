import type { ReactNode } from "react";
import { RevealPhoto } from "@/components/sections/RevealPhoto";
import Image from "next/image";
import Link from "next/link";

import type { Work } from "@/lib/work";

// Without reveal the cover is left as it is.
function Cover({ reveal, children }: { reveal: boolean; children: ReactNode }) {
  return reveal ? <RevealPhoto>{children}</RevealPhoto> : children;
}

// Case cards: 1 column on narrow screens, 2 from md:. The whole card is one link to the case.
// Used by /work, "More works" on a case page and "Selected works" on the home page.
export function WorkCards({
  works,
  headingLevel: Heading = "h2",
  reveal = false,
}: {
  works: Work[];
  headingLevel?: "h2" | "h3";
  /** The cards and their covers appear on scroll (inside ScrollReveal). */
  reveal?: boolean;
}) {
  return (
    <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {works.map((work) => (
        <li key={work.slug} data-reveal={reveal ? "block" : undefined} className="flex">
          <Link
            href={`/work/${work.slug}`}
            className="group flex w-full min-w-0 flex-col gap-4 rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Cover reveal={reveal}>
              <span className="relative block aspect-card overflow-hidden rounded-card border border-line bg-surface">
                <Image
                  src={work.cover.src}
                  unoptimized={work.cover.unoptimized}
                  alt={work.coverAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
                />
              </span>
            </Cover>
            <span className="flex items-start justify-between gap-4">
              <Heading className="min-w-0 break-words text-lead font-semibold text-ink group-hover:text-accent">
                {work.title}
              </Heading>
              <span className="text-caption text-ink-muted">
                {work.draft && "Draft · "}
                {work.year}
              </span>
            </span>
            <span className="text-caption text-ink-muted">{work.role}</span>
            <span className="text-body text-ink">{work.summary}</span>
            {work.tags.length > 0 && (
              <span className="flex flex-wrap gap-2">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-control border border-line px-3 text-caption text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
