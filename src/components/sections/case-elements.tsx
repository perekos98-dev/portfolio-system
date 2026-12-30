import { RevealPhoto } from "@/components/sections/RevealPhoto";
import { RiseWords } from "@/components/sections/RiseWords";
import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import * as React from "react";

import type { getWorkContent } from "@/lib/work-content";

// The elements of a case text, shared by CaseContent and PortfolioCaseContent.

type PictureSizes = NonNullable<Awaited<ReturnType<typeof getWorkContent>>>["sizes"];

type Children = { children?: React.ReactNode };

export function element(tag: string, className: string, reveal?: "block" | "line") {
  return function CaseElement({ children, ...props }: Children) {
    return React.createElement(tag, { ...props, className, "data-reveal": reveal }, children);
  };
}

// A heading of plain text rises letter by letter; with a link or code inside it appears as a block.
export function heading(tag: "h2" | "h3", className: string) {
  return function CaseHeading({ children, ...props }: Children) {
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
  h1: "H3",
  h2: "H3",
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

export function rename(node: RenderableTreeNode): RenderableTreeNode {
  if (Array.isArray(node)) return node.map(rename) as unknown as RenderableTreeNode;
  if (!Markdoc.Tag.isTag(node)) return node;
  return new Markdoc.Tag(styled[node.name] ?? node.name, node.attributes, node.children.map(rename));
}

const link = "underline underline-offset-4 outline-offset-2 focus-visible:outline-2";

// The text takes its colour from the box around it, so the same elements serve a filled card.
export const elements = {
  P: element("p", "text-body", "block"),
  Ul: element("ul", "flex list-disc flex-col gap-2 pl-6 text-body"),
  Ol: element("ol", "flex list-decimal flex-col gap-2 pl-6 text-body"),
  Li: element("li", "", "block"),
  Quote: element("blockquote", "border-l-2 border-accent pl-4 text-ink-muted", "block"),
  Pre: element("pre", "overflow-x-auto rounded-card bg-surface p-4 text-caption text-ink", "block"),
  Hr: element("hr", "origin-left border-line", "line"),
  Table: element("table", "w-full border-collapse text-left text-caption", "block"),
  Th: element("th", "border border-line p-2 font-semibold"),
  Td: element("td", "border border-line p-2"),
  A: element("a", `${link} hover:text-accent focus-visible:outline-ink`),
  Code: element("code", "rounded-tile bg-surface px-2 text-ink"),
};

export const filledElements = {
  ...elements,
  A: element("a", `${link} hover:text-accent-soft focus-visible:outline-canvas`),
};

// A Ukrainian paragraph inside an English case: a quotation (the prompts of the portfolio case).
// An English lead-in such as "Next prompt:" stays outside of it.
export const LEAD_IN = /^([A-Za-z ]+:)\s+(?=\p{Script=Cyrillic})/u;

export function Quotation({ text }: { text: string }) {
  const lead = text.match(LEAD_IN);
  return (
    <div data-reveal="block" className="flex flex-col gap-2">
      {lead && <p className="text-body">{lead[1]}</p>}
      <blockquote lang="uk" className="border-l-2 border-accent bg-surface p-4 text-body">
        {lead ? text.slice(lead[0].length) : text}
      </blockquote>
    </div>
  );
}

// The picture component of one case: `sizes` are the real sizes of its files (getWorkContent).
export function caseImage(sizes: PictureSizes) {
  return function CaseImage({ src, alt = "", title }: { src: string; alt?: string; title?: string }) {
    const size = sizes.get(src);
    const className = "h-auto w-full rounded-card border border-line";
    // A picture from another site has no file to measure: a plain img keeps its proportions.
    if (!size) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={src} alt={alt} title={title} className={className} />;
    }
    return (
      <RevealPhoto className="w-full">
        <Image
          src={size.src}
          unoptimized={size.unoptimized}
          alt={alt}
          title={title}
          width={size.width}
          height={size.height}
          sizes="(min-width: 1280px) 1216px, 100vw"
          className={className}
        />
      </RevealPhoto>
    );
  };
}
