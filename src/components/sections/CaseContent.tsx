import { RevealPhoto } from "@/components/sections/RevealPhoto";
import { RiseWords } from "@/components/sections/RiseWords";
import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import * as React from "react";

import { diskSource, getPreviewSource, type ContentSource } from "@/lib/preview";
import { getWorkContent } from "@/lib/work-content";

// The case text: a narrow column (max-w-content), pictures wider than it (max-w-compact).
// Every picture keeps its own proportions (real width and height), tall ones are not cropped.

const column = "w-full max-w-content";

function element(tag: string, className: string, reveal?: "block" | "line") {
  return function CaseElement({ children, ...props }: { children?: React.ReactNode }) {
    return React.createElement(tag, { ...props, className, "data-reveal": reveal }, children);
  };
}

// A heading of plain text rises letter by letter; with a link or code inside it appears as a block.
function heading(tag: "h2" | "h3", className: string) {
  return function CaseHeading({ children, ...props }: { children?: React.ReactNode }) {
    const parts = React.Children.toArray(children);
    if (!parts.every((part) => typeof part === "string")) {
      return React.createElement(tag, { ...props, className, "data-reveal": "block" }, children);
    }
    const text = parts.join("");
    return React.createElement(
      tag,
      { ...props, className, "aria-label": text, "data-reveal": "title" },
      <RiseWords scroll text={text} />,
    );
  };
}

// Markdoc renders plain tags by their HTML names; these names are swapped for styled components.
const styled: Record<string, string> = {
  h1: "H2",
  h2: "H2",
  h3: "H3",
  h4: "H3",
  h5: "H3",
  h6: "H3",
  p: "P",
  ul: "Ul",
  ol: "Ol",
  li: "Li",
  blockquote: "Quote",
  pre: "Pre",
  hr: "Hr",
  table: "Table",
  th: "Th",
  td: "Td",
  a: "A",
  code: "Code",
};

function rename(node: RenderableTreeNode): RenderableTreeNode {
  if (Array.isArray(node)) return node.map(rename) as unknown as RenderableTreeNode;
  if (!Markdoc.Tag.isTag(node)) return node;
  return new Markdoc.Tag(styled[node.name] ?? node.name, node.attributes, node.children.map(rename));
}

const elements = {
  H2: heading("h2", `${column} pt-6 text-lead font-semibold text-ink`),
  H3: heading("h3", `${column} pt-4 text-body font-semibold text-ink`),
  P: element("p", `${column} text-body text-ink`, "block"),
  Ul: element("ul", `${column} flex list-disc flex-col gap-2 pl-6 text-body text-ink`),
  Ol: element("ol", `${column} flex list-decimal flex-col gap-2 pl-6 text-body text-ink`),
  Li: element("li", "", "block"),
  Quote: element("blockquote", `${column} border-l-2 border-accent pl-4 text-ink-muted`, "block"),
  Pre: element("pre", `${column} overflow-x-auto rounded-card bg-surface p-4 text-caption text-ink`, "block"),
  Hr: element("hr", `${column} origin-left border-line`, "line"),
  Table: element("table", `${column} border-collapse text-left text-caption text-ink`, "block"),
  Th: element("th", "border border-line p-2 font-semibold"),
  Td: element("td", "border border-line p-2"),
  A: element(
    "a",
    "underline underline-offset-4 outline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-ink",
  ),
  Code: element("code", "rounded-tile bg-surface px-2"),
};

// Render it only for a slug from the list of works.
// `version` (contentVersion()) is only part of the cache key.
export async function CaseContent({ slug, version }: { slug: string; version: string }) {
  // The preview source reads cookies, so it cannot be used inside the cached component.
  const preview = await getPreviewSource();
  if ((await draftMode()).isEnabled) return renderCase(slug, preview ?? diskSource);
  return <PublishedCaseContent slug={slug} version={version} />;
}

// Cached as rendered output: the Markdoc tree itself (class instances) cannot be cached.
async function PublishedCaseContent({ slug }: { slug: string; version: string }) {
  "use cache";
  cacheLife("max");

  return renderCase(slug, diskSource);
}

async function renderCase(slug: string, source: ContentSource) {
  const content = await getWorkContent(slug, source);
  if (!content) return null;
  const { tree, sizes } = content;

  function CaseImage({ src, alt = "", title }: { src: string; alt?: string; title?: string }) {
    const size = sizes.get(src);
    const className = "h-auto w-full max-w-compact rounded-card border border-line";
    // A picture from another site has no file to measure: a plain img keeps its proportions.
    if (!size) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={src} alt={alt} title={title} className={className} />;
    }
    return (
      <RevealPhoto className="w-full max-w-compact">
        <Image
          src={size.src}
          unoptimized={size.unoptimized}
          alt={alt}
          title={title}
          width={size.width}
          height={size.height}
          sizes="(min-width: 1024px) 960px, 100vw"
          className={className}
        />
      </RevealPhoto>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {Markdoc.renderers.react(rename(tree), React, {
        components: { ...elements, CaseImage },
      })}
    </div>
  );
}
