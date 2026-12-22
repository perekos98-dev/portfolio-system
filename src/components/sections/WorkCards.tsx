import Image from "next/image";
import Link from "next/link";

import type { Work } from "@/lib/work";

const STEP_MS = 250; // the same interval between cards as on scroll (ScrollReveal)

// Case cards: 1 column on narrow screens, 2 from md:. The whole card is one link to the case.
// Used by /work, "More works" on a case page and "Selected works" on the home page.
export function WorkCards({
  works,
  headingLevel: Heading = "h2",
  reveal = false,
  enterDelay,
}: {
  works: Work[];
  headingLevel?: "h2" | "h3";
  /** The cards appear on scroll, one after another (inside ScrollReveal). */
  reveal?: boolean;
  /** For a grid on the first screen: the delay in ms of the first card's CSS entrance. */
  enterDelay?: number;
}) {
  return (
    <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {works.map((work, index) => (
        <li key={work.slug} data-reveal={reveal ? "card" : undefined} className="flex">
          {/* The CSS entrance is on its own box: ScrollReveal moves and measures the <li>. */}
          <div
            className={`flex w-full min-w-0 ${enterDelay === undefined ? "" : "motion-safe:animate-card"}`}
            style={
              enterDelay === undefined
                ? undefined
                : { animationDelay: `${enterDelay + index * STEP_MS}ms` }
            }
          >
            <Link
              href={`/work/${work.slug}`}
              className="group flex w-full min-w-0 flex-col gap-4 rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-98"
            >
                <span className="relative block aspect-card overflow-hidden rounded-card border border-line bg-surface group-hover:shadow-lg motion-safe:transition-shadow motion-safe:duration-300 motion-safe:ease-out">
                <Image
                  src={work.cover.src}
                  unoptimized={work.cover.unoptimized}
                  alt={work.coverAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                />
              </span>
                <span className="flex items-start justify-between gap-4">
                <Heading className="min-w-0 break-words text-lead font-semibold text-ink group-hover:text-accent group-focus-visible:text-accent motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out">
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
          </div>
        </li>
      ))}
    </ul>
  );
}
