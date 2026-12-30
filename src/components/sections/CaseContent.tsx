import { RevealLine } from "@/components/sections/RevealLine";
import { RevealMark } from "@/components/sections/RevealMark";
import { RiseWords } from "@/components/sections/RiseWords";
import {
  caseImage,
  element,
  elements,
  filledElements,
  heading,
  Quotation,
  rename,
} from "@/components/sections/case-elements";
import { PortfolioCase } from "@/components/sections/PortfolioCaseContent";
import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import * as React from "react";

import { isUkrainian, layoutCase, textOf, type CaseSection } from "@/lib/case-layout";
import { diskSource, getPreviewSource, type ContentSource } from "@/lib/preview";
import { getWorkContent } from "@/lib/work-content";

// The case text on the page grid (layoutCase splits it). Every h2 is a section: from lg: its numbered
// label stands in the left column of four and the text in the other three, below lg: the label is
// above the text. Pictures take the whole width and keep their own proportions.

export const PORTFOLIO_SLUG = "portfolio-site";

// Render it only for a slug from the list of works.
// `version` (contentVersion()) is only part of the cache key.
export async function CaseContent({ slug, version }: { slug: string; version: string }) {
  // The preview source reads cookies, so it cannot be used inside the cached component.
  const preview = await getPreviewSource();
  if ((await draftMode()).isEnabled) return renderCase(slug, preview ?? diskSource);
  return <PublishedCaseContent slug={slug} version={version} />;
}

// The paragraph before the first heading ("Study project"), shown above the title.
export async function CaseLabel({ slug, version, delay }: { slug: string; version: string; delay: number }) {
  const preview = await getPreviewSource();
  if ((await draftMode()).isEnabled) return renderLabel(slug, preview ?? diskSource, delay);
  return <PublishedCaseLabel slug={slug} version={version} delay={delay} />;
}

// Cached as rendered output: the Markdoc tree itself (class instances) cannot be cached.
async function PublishedCaseContent({ slug }: { slug: string; version: string }) {
  "use cache";
  cacheLife("max");

  return renderCase(slug, diskSource);
}

async function PublishedCaseLabel({ slug, delay }: { slug: string; version: string; delay: number }) {
  "use cache";
  cacheLife("max");

  return renderLabel(slug, diskSource, delay);
}

async function renderLabel(slug: string, source: ContentSource, delay: number) {
  const content = await getWorkContent(slug, source);
  const label = content && layoutCase(content.tree).label;
  if (!label) return null;

  return (
    <p className="animate-enter text-caption uppercase text-accent" style={{ animationDelay: `${delay}ms` }}>
      {label}
    </p>
  );
}

async function renderCase(slug: string, source: ContentSource) {
  const content = await getWorkContent(slug, source);
  if (!content) return null;
  const { tree, sizes } = content;
  // This one case has its own layout (docs/work.md), in the preview too.
  if (slug === PORTFOLIO_SLUG) return <PortfolioCase tree={tree} sizes={sizes} />;
  const { sections } = layoutCase(tree);
  // In a case written in Ukrainian its paragraphs are the text itself, not quotations.
  const ukrainian = isUkrainian(textOf(tree));

  const CaseImage = caseImage(sizes);

  function render(node: RenderableTreeNode, components: Record<string, React.ComponentType<never>>) {
    if (!ukrainian && Markdoc.Tag.isTag(node) && node.name === "p" && isUkrainian(textOf(node))) {
      return <Quotation text={textOf(node)} />;
    }
    return Markdoc.renderers.react(rename(node), React, {
      components: { ...components, CaseImage },
    });
  }

  function renderSection(section: CaseSection, number: number, line: boolean, first: boolean) {
    const { title, blocks } = section;
    const overview = title?.text.toLowerCase() === "overview";
    // Without an h2 above it, a subheading takes its level, so no level is skipped.
    const H3 = heading(title ? "h3" : "h2", "pt-4 text-lead font-semibold");
    const components = {
      ...elements,
      H3,
      ...(overview && { P: element("p", "text-intro md:text-lead lg:text-about", "block") }),
    };
    const plain = title?.nodes.every((node) => typeof node === "string");
    const column = "min-w-0 lg:col-span-3 lg:col-start-2";

    return (
      <section
        className={`relative grid grid-cols-1 content-start gap-6 lg:grid-cols-4 ${first ? "" : line ? "mt-8 pt-8" : "mt-section-compact"}`}
      >
        {line && <RevealLine className="top-0 border-t border-line" />}
        {title && (
          <h2
            aria-label={`${String(number).padStart(2, "0")} ${title.text}`}
            data-reveal={plain ? "title" : "block"}
            className="flex items-start gap-2 self-start text-caption font-normal uppercase text-ink-muted lg:col-start-1"
          >
            <RevealMark className="border border-ink-muted px-2">
              {String(number).padStart(2, "0")}
            </RevealMark>
            <RevealMark>—</RevealMark>
            <span className="min-w-0 break-words text-accent">
              {plain ? (
                <RiseWords scroll text={title.text} />
              ) : (
                Markdoc.renderers.react(title.nodes, React)
              )}
            </span>
          </h2>
        )}
        {blocks.map((block, index) => {
          if (block.type === "image") {
            return (
              <div key={index} className="min-w-0 lg:col-span-4">
                {render(block.node, components)}
              </div>
            );
          }
          if (block.type === "cards") {
            return (
              <ul key={index} className={`grid grid-cols-1 gap-6 lg:grid-cols-2 ${column}`}>
                {block.cards.map((card, position) => {
                  const filled = position % 2 === 1;
                  return (
                    <li
                      key={position}
                      data-reveal="block"
                      className={`flex min-w-0 flex-col gap-4 break-words rounded-card border-2 border-accent p-6 ${filled ? "bg-accent text-canvas" : "bg-canvas text-ink"}`}
                    >
                      {card.map((node, part) => (
                        <React.Fragment key={part}>
                          {render(node, {
                            ...(filled ? filledElements : elements),
                            // Inside a card: the card itself appears as one block.
                            H3: element("h3", "text-lead font-semibold"),
                            P: element("p", "text-body"),
                          })}
                        </React.Fragment>
                      ))}
                    </li>
                  );
                })}
              </ul>
            );
          }
          return (
            <div key={index} className={`break-words text-ink ${column} ${overview ? "" : "max-w-content"}`}>
              {render(block.node, components)}
            </div>
          );
        })}
      </section>
    );
  }

  return (
    <div className="flex flex-col pt-6">
      {sections.map((section, index) => {
        const number = sections.slice(0, index + 1).filter((item) => item.title).length;
        // A thin line between sections, unless a picture already parts them.
        const line = index > 0 && sections[index - 1].blocks.at(-1)?.type !== "image";
        return (
          <React.Fragment key={index}>
            {renderSection(section, number, line, index === 0)}
          </React.Fragment>
        );
      })}
    </div>
  );
}
