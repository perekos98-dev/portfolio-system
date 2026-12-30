import Image from "next/image";
import Link from "next/link";

import { STEP_MS } from "@/components/sections/WorkCards";
import type { Work } from "@/lib/work";

// Up to and with the first colon or comma, then the rest of the title.
const TITLE_PARTS = /^([^:,]*[:,])\s*(.*)$/;

// The case list of /work: one case a row, the whole row is one link to the case.
// - below 1024: the cover, the text block under it;
// - 1024+: the cover in 7 of 12 columns, the block beside it, as tall as the cover or taller when
//   its text needs more (the cover stays 16:10).
// Odd rows have a white block with an accent border, even rows an accent block.
export function WorkRows({ works, enterDelay }: { works: Work[]; enterDelay: number }) {
  return (
    <ul className="flex flex-col gap-12">
      {works.map((work, index) => {
        const filled = index % 2 === 1;
        const [, lead, rest] = work.title.match(TITLE_PARTS) ?? [null, work.title, ""];

        return (
          <li key={work.slug} data-reveal="card" className="flex">
            {/* The CSS entrance is on its own box: ScrollReveal moves and measures the <li>. */}
            <div
              className="flex w-full min-w-0 animate-card"
              style={{ animationDelay: `${enterDelay + index * STEP_MS}ms` }}
            >
              <Link
                href={`/work/${work.slug}`}
                className="group grid w-full min-w-0 grid-cols-1 gap-4 rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-98 lg:grid-cols-12 lg:gap-6"
              >
                <span className="relative block aspect-card self-start overflow-hidden rounded-card border border-line bg-surface group-hover:shadow-lg motion-safe:transition-shadow motion-safe:duration-300 motion-safe:ease-out lg:col-span-7">
                  <Image
                    src={work.cover.src}
                    unoptimized={work.cover.unoptimized}
                    alt={work.coverAlt}
                    fill
                    loading={index === 0 ? "eager" : undefined}
                    sizes="(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                  />
                </span>
                <span
                  className={`flex min-w-0 flex-col gap-4 rounded-card border-2 border-accent p-8 lg:col-span-5 ${filled ? "bg-accent text-canvas" : "bg-canvas text-ink"}`}
                >
                  <span className="flex items-start justify-between gap-4">
                    <span
                      className={`flex flex-wrap items-center gap-2 text-caption uppercase ${filled ? "" : "text-ink-muted"}`}
                    >
                      <span className={`border px-2 ${filled ? "border-canvas" : "border-ink-muted"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>—</span>
                      <span className={filled ? "" : "text-accent"}>{work.year}</span>
                      {work.draft && <span>· Draft</span>}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      className={`size-8 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-2 motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-visible:translate-x-2 motion-safe:group-focus-visible:-translate-y-2 lg:size-12 ${filled ? "" : "text-accent"}`}
                    >
                      {/* The line keeps its width at both sizes of the arrow. */}
                      <path d="M5 19 19 5M8 5h11v11" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </span>
                  <h2 aria-label={work.title} className="break-words">
                    <span aria-hidden="true" className="block text-title font-bold">
                      {lead}
                    </span>
                    {rest && (
                      <span
                        aria-hidden="true"
                        className={`block text-lead font-light ${filled ? "" : "text-accent"}`}
                      >
                        {rest}
                      </span>
                    )}
                  </h2>
                  <span className="text-body">{work.summary}</span>
                  <span className="mt-auto flex flex-col gap-3">
                    <span className={`text-caption ${filled ? "" : "text-ink-muted"}`}>{work.role}</span>
                    {work.tags.length > 0 && (
                      <span className="flex flex-wrap gap-2">
                        {work.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-control px-3 text-caption ${filled ? "bg-canvas text-accent" : "bg-accent text-canvas"}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                </span>
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
