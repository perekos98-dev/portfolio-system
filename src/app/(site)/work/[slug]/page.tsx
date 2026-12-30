import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { CaseContent, CaseLabel, PORTFOLIO_SLUG } from "@/components/sections/CaseContent";
import { RevealDown } from "@/components/sections/RevealDown";
import { RiseWords } from "@/components/sections/RiseWords";
import { WorkCards } from "@/components/sections/WorkCards";
import { TextLink } from "@/components/TextLink";
import { pageMetadata } from "@/lib/metadata";
import { contentVersion, getPublishedWorks, getWorks } from "@/lib/work";

// One case (docs/work.md). Unknown addresses and, outside preview mode, drafts show the "not found"
// page.

// The page reads params without a Suspense fallback: published cases are prerendered, and a draft
// or unknown address must answer with "not found", not with a loading shell first.
export const instant = false;

// Up to and with the first colon or comma, then the rest of the title (as on /work).
const TITLE_PARTS = /^([^:,]*[:,])\s*(.*)$/;

// Entrance delays in ms: back link, label, title letter by letter, project data, cover. The cover is the largest
// element of the screen, so its delay stays short, also with a long title.
const TITLE_DELAY_MS = 60;
const LETTER_STEP_MS = 35;
// The project data and the cover do not wait for the whole title: their delay grows with the first
// words only.
const WORD_DELAY_MS = 40;
const LAST_WORD = 4;

export async function generateStaticParams() {
  const works = await getPublishedWorks();
  // Cache Components needs at least one param; with no published cases the placeholder is a 404.
  if (works.length === 0) return [{ slug: "__none__" }];
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = (await getWorks()).find((item) => item.slug === slug);
  if (!work) return {};

  return pageMetadata({
    title: `${work.title} — Taisiia Perekos`,
    description: work.summary,
    image: work.ogImage,
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const works = await getWorks();
  const work = works.find((item) => item.slug === slug);
  if (!work) notFound();
  const others = works.filter((item) => item.slug !== slug);

  const meta = [
    { label: "Role", value: work.role },
    { label: "Year", value: String(work.year) },
    { label: "Tags", value: work.tags.length > 0 ? work.tags : "" },
  ].filter((item) => item.value);

  const [, lead, rest] = work.title.match(TITLE_PARTS) ?? [null, work.title, ""];

  const words = work.title.split(" ").length;
  const metaDelay = TITLE_DELAY_MS + Math.min(words, LAST_WORD + 1) * WORD_DELAY_MS;
  const coverDelay = metaDelay + 40;

  return (
    <PageTransition>
      {/* The figures of the portfolio case stick out past the page width: cut at the screen edge. */}
      <main
        className={`col-start-1 row-start-1 min-w-0 bg-canvas${slug === PORTFOLIO_SLUG ? " overflow-x-clip" : ""}`}
      >
        <ScrollReveal>
          <article className="mx-auto flex w-full max-w-page flex-col gap-8 px-4 pt-6 md:px-8">
            <div className="animate-enter">
              <TextLink href="/work">← All works</TextLink>
            </div>
            <div className="flex flex-col gap-4">
              <CaseLabel slug={slug} version={contentVersion()} delay={TITLE_DELAY_MS} />
              <div className="@container">
                <h1 aria-label={work.title} className="flex flex-col gap-2 break-words text-ink">
                  <span aria-hidden="true" className="text-heading-fit font-bold lg:text-display">
                    <RiseWords text={lead} delay={TITLE_DELAY_MS} step={LETTER_STEP_MS} />
                  </span>
                  {rest && (
                    <span aria-hidden="true" className="text-lead font-light text-accent md:text-heading">
                      <RiseWords
                        text={rest}
                        delay={TITLE_DELAY_MS}
                        step={LETTER_STEP_MS}
                        offset={lead.replaceAll(" ", "").length}
                      />
                    </span>
                  )}
                </h1>
              </div>
            </div>
            <dl
              className="grid grid-cols-1 divide-y-2 divide-accent rounded-tile border-2 border-accent animate-enter md:auto-cols-fr md:grid-flow-col md:grid-cols-none md:divide-x-2 md:divide-y-0"
              style={{ animationDelay: `${metaDelay}ms` }}
            >
              {meta.map((item) => (
                <div key={item.label} className="flex min-w-0 flex-col gap-2 p-4">
                  <dt className="text-caption uppercase text-ink-muted">{item.label}</dt>
                  <dd className="break-words text-body text-ink">
                    {Array.isArray(item.value) ? (
                      <ul className="flex flex-wrap gap-2">
                        {item.value.map((tag) => (
                          <li key={tag} className="rounded-control bg-accent px-3 text-caption text-canvas">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <RevealDown delay={coverDelay}>
              <Image
                src={work.cover.src}
                unoptimized={work.cover.unoptimized}
                alt={work.coverAlt}
                width={work.cover.width}
                height={work.cover.height}
                sizes="(min-width: 1280px) 1216px, 100vw"
                preload
                className="h-auto w-full rounded-card border border-line"
              />
            </RevealDown>
            <CaseContent slug={slug} version={contentVersion()} />
          </article>

          <div
            className={`mx-auto flex w-full max-w-page flex-col items-start gap-6 px-4 md:px-8 ${slug === PORTFOLIO_SLUG ? "mt-rhythm md:mt-rhythm-wide" : "mt-section-compact"}`}
          >
            {others.length > 0 && (
              <section aria-labelledby="more-works-heading" className="flex w-full flex-col gap-6">
                <h2
                  id="more-works-heading"
                  aria-label="More works"
                  data-reveal="title"
                  className="text-heading font-light text-ink"
                >
                  <RiseWords scroll text="More works" />
                </h2>
                <WorkCards works={others} headingLevel="h3" reveal />
              </section>
            )}
            <div data-reveal="block">
              <TextLink href="/work">← All works</TextLink>
            </div>
          </div>
        </ScrollReveal>
      </main>
    </PageTransition>
  );
}
