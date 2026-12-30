import Image from "next/image";
import Link from "next/link";

import type { Work } from "@/lib/work";

export const STEP_MS = 250; // the same interval between cards as on scroll (ScrollReveal)

// Covers with a dark picture under the arrow get a light arrow, the rest of them are listed here.
const DARK_ARROW = new Set(["spikup"]);

// Case cards. The whole card is one link to the case.
// - "full" ("More works" on a case page): 1 column on narrow screens, 2 from md:;
// - "covers" ("Selected works" on the home page): covers only with an arrow, 1 column, 3 from lg:.
export function WorkCards({
  works,
  headingLevel: Heading = "h2",
  reveal = false,
  enterDelay,
  variant = "full",
}: {
  works: Work[];
  variant?: "full" | "covers";
  headingLevel?: "h2" | "h3";
  /** The cards appear on scroll, one after another (inside ScrollReveal). */
  reveal?: boolean;
  /** For a grid on the first screen: the delay in ms of the first card's CSS entrance. */
  enterDelay?: number;
}) {
  const covers = variant === "covers";

  return (
    <ul className={`grid grid-cols-1 ${covers ? "gap-6 lg:grid-cols-3" : "gap-8 md:grid-cols-2"}`}>
      {works.map((work, index) => (
        <li key={work.slug} data-reveal={reveal ? "card" : undefined} className="flex">
          {/* The CSS entrance is on its own box: ScrollReveal moves and measures the <li>. */}
          <div
            className={`flex w-full min-w-0 ${enterDelay === undefined ? "" : "animate-card"}`}
            style={
              enterDelay === undefined
                ? undefined
                : { animationDelay: `${enterDelay + index * STEP_MS}ms` }
            }
          >
            <Link
              href={`/work/${work.slug}`}
              aria-label={covers ? work.title : undefined}
              className="group flex w-full min-w-0 flex-col gap-4 rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-98"
            >
              <span className="relative block aspect-card overflow-hidden rounded-card border border-line bg-surface group-hover:shadow-lg motion-safe:transition-shadow motion-safe:duration-300 motion-safe:ease-out">
                <Image
                  src={work.cover.src}
                  unoptimized={work.cover.unoptimized}
                  alt={work.coverAlt}
                  fill
                  sizes={covers ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                />
                {covers && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    className={`absolute bottom-4 left-4 size-8 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-2 motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-visible:translate-x-2 motion-safe:group-focus-visible:-translate-y-2 ${DARK_ARROW.has(work.slug) ? "text-ink" : "text-canvas"}`}
                  >
                    <path d="M5 19 19 5M8 5h11v11" />
                  </svg>
                )}
              </span>
              {!covers && (
                <>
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
                </>
              )}
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
