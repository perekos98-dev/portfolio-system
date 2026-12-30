import {
  caseImage,
  elements,
  filledElements,
  heading,
  LEAD_IN,
  rename,
} from "@/components/sections/case-elements";
import { RevealMark } from "@/components/sections/RevealMark";
import { RiseWords } from "@/components/sections/RiseWords";
import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import * as React from "react";

import orbits from "@/assets/hero-orbits.png";
import { isUkrainian, layoutCase, textOf, type CaseBlock, type CaseSection } from "@/lib/case-layout";
import type { getWorkContent } from "@/lib/work-content";

// The text of the case /work/portfolio-site as glass plates (docs/work.md). The content is the
// ordinary Markdoc of the admin: a section is known by its title, and a section with another title
// is a plain glass plate.

type Content = NonNullable<Awaited<ReturnType<typeof getWorkContent>>>;
type Components = Record<string, React.ComponentType<never>>;
type Render = (node: RenderableTreeNode, components: Components) => React.ReactNode;

const glass = "border-line bg-surface/60 text-ink backdrop-blur-md";
const frame = "border-6 border-accent bg-surface/60 text-ink backdrop-blur-md";
const filled = "border-accent bg-accent text-canvas";

const plate = "min-w-0 rounded-panel break-words lg:text-justify lg:hyphens-auto";
const padding = "p-6 md:p-8";
// From lg: the label (or the name of an example) is on the left, the text in the other three columns.
const columns = "grid grid-cols-1 content-start items-start gap-6 lg:grid-cols-4";

type Kind = "plate" | "tools" | "cards" | "prompts" | "plan";
type Look = { kind: Kind; surface: string; big?: boolean };

const looks: Record<string, Look> = {
  overview: { kind: "plate", surface: glass, big: true },
  "challenge and constraints": { kind: "plate", surface: glass },
  "my role": { kind: "plate", surface: frame },
  tools: { kind: "tools", surface: glass },
  "key decisions": { kind: "cards", surface: glass },
  "my prompts": { kind: "prompts", surface: glass },
  "where ai did not help": { kind: "plate", surface: filled, big: true },
  "plan and result": { kind: "plan", surface: glass },
  results: { kind: "plate", surface: glass },
  "what i learned": { kind: "plate", surface: frame },
};

// The decorative 3D figure behind a plate, by section: right, left, right, left. It sticks out past
// the edge of the plates and shows through the glass. Hidden below md:.
const figures: Record<string, { place: string; float: string }> = {
  tools: { place: "-right-32 -top-48 xl:-right-48", float: "motion-safe:animate-float-slow" },
  "my prompts": { place: "-left-32 top-48 xl:-left-48", float: "motion-safe:animate-float-slow-reverse" },
  "plan and result": { place: "-right-32 -top-24 xl:-right-48", float: "motion-safe:animate-float-slow" },
  "what i learned": { place: "-left-32 -bottom-16 xl:-left-48", float: "motion-safe:animate-float-slow-reverse" },
};

function Figure({ place, float }: { place: string; float: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 hidden aspect-hero w-88 md:block lg:w-104 xl:w-128 ${place}`}
    >
      {/* Two boxes, so the float and the turn do not overwrite each other's transform. */}
      <div className={`relative size-full ${float}`}>
        <Image
          src={orbits}
          alt=""
          fill
          sizes="(min-width: 1280px) 512px, (min-width: 1024px) 416px, 352px"
          className="object-contain motion-safe:animate-turn"
        />
      </div>
    </div>
  );
}

// The label "01 — Overview", which is the h2 of the section.
function Label({ title, number, inverse }: { title: CaseSection["title"]; number: number; inverse?: boolean }) {
  if (!title) return null;
  const plain = title.nodes.every((node) => typeof node === "string");
  const index = String(number).padStart(2, "0");

  return (
    <h2
      aria-label={`${index} ${title.text}`}
      data-reveal={plain ? "title" : "block"}
      className={`flex items-start gap-2 text-left text-caption font-normal uppercase ${inverse ? "text-canvas" : "text-ink"}`}
    >
      <RevealMark className={`border px-2 ${inverse ? "border-canvas" : "border-ink-muted"}`}>{index}</RevealMark>
      <RevealMark>—</RevealMark>
      <span className={`min-w-0 break-words ${inverse ? "" : "text-accent"}`}>
        {plain ? <RiseWords scroll text={title.text} /> : Markdoc.renderers.react(title.nodes, React)}
      </span>
    </h2>
  );
}

const tagName = (node: RenderableTreeNode) => (Markdoc.Tag.isTag(node) ? node.name : "");

// The nodes of a section's plain blocks (text and pictures), in order.
const nodesOf = (blocks: CaseBlock[]) =>
  blocks.flatMap((block) => (block.type === "cards" ? block.cards.flat() : [block.node]));

// "What I got: …" with the words before the colon in accent.
const PLAN_LEAD = /^(What [^:]{1,40}:)\s*([\s\S]*)$/;

function planParagraph(node: RenderableTreeNode) {
  const match = tagName(node) === "p" ? textOf(node).match(PLAN_LEAD) : null;
  if (!match) return null;
  return (
    <p className="text-body">
      <span className="font-semibold text-accent">{match[1]}</span> {match[2]}
    </p>
  );
}

// A quoted prompt. The first one is white with an accent outline; the one after an English lead-in
// ("Next prompt:") is filled with accent.
function Prompt({ text }: { text: string }) {
  const lead = text.match(LEAD_IN);
  return (
    <div className="flex flex-col gap-2">
      {lead && <p className="text-body font-semibold text-accent">{lead[1]}</p>}
      <blockquote
        lang="uk"
        className={`rounded-card border-2 border-accent p-6 text-body ${lead ? "bg-accent text-canvas" : "bg-canvas text-ink"}`}
      >
        {lead ? text.slice(lead[0].length) : text}
      </blockquote>
    </div>
  );
}

// A list item "Name: what it does" as a tile.
function tools(node: RenderableTreeNode) {
  if (!Markdoc.Tag.isTag(node)) return null;
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
      {node.children.map((item, index) => {
        const text = textOf(item);
        const colon = text.indexOf(":");
        return (
          <li key={index} data-reveal="block" className={`flex flex-col gap-2 border ${plate} p-4 xl:p-6 ${glass}`}>
            <span className="text-lead font-bold text-accent">{colon > 0 ? text.slice(0, colon) : text}</span>
            {colon > 0 && <span className="text-body">{text.slice(colon + 1).trim()}</span>}
          </li>
        );
      })}
    </ul>
  );
}

export function PortfolioCase({ tree, sizes }: Content) {
  const { sections } = layoutCase(tree);
  const CaseImage = caseImage(sizes);
  const render: Render = (node, components) =>
    Markdoc.renderers.react(rename(node), React, { components: { ...components, CaseImage } });

  const text = { ...elements, P: plainElement("p", "text-body"), Li: plainElement("li", ""), H3: heading("h3", "text-lead font-semibold") };
  // "big" is the "Overview" plate, smaller below md:. "inverse" is the big text of the filled plate.
  const big = { ...text, P: plainElement("p", "text-intro md:text-lead lg:text-about") };
  const inverse = { ...text, P: plainElement("p", "text-lead lg:text-about"), A: filledElements.A };

  function body(section: CaseSection, look: Look) {
    const nodes = nodesOf(section.blocks);
    const components = look.surface === filled ? inverse : look.big ? big : text;

    return nodes.map((node, index) => (
      <React.Fragment key={index}>
        {(look.kind === "plan" && planParagraph(node)) ||
          render(node, look.kind === "plan" ? { ...components, Ul: planList } : components)}
      </React.Fragment>
    ));
  }

  // Every h3 of "My prompts" is one example in its own plate, its name on the left.
  function prompts(section: CaseSection) {
    const intro: RenderableTreeNode[] = [];
    const examples: { name: string; nodes: RenderableTreeNode[] }[] = [];
    for (const node of nodesOf(section.blocks)) {
      if (/^h[3-6]$/.test(tagName(node))) examples.push({ name: textOf(node), nodes: [] });
      else (examples.at(-1)?.nodes ?? intro).push(node);
    }

    return (
      <>
        {intro.map((node, index) => (
          <React.Fragment key={index}>{render(node, elements)}</React.Fragment>
        ))}
        {examples.map((example, position) => (
          <div key={position} data-reveal="block" className={`border ${columns} ${plate} ${padding} ${glass}`}>
            <h3 className="text-left text-lead font-semibold">{example.name}</h3>
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-3">
              {example.nodes.map((node, index) => (
                <React.Fragment key={index}>
                  {tagName(node) === "p" && isUkrainian(textOf(node)) ? (
                    <Prompt text={textOf(node)} />
                  ) : (
                    render(node, { ...elements, P: plainElement("p", "text-body") })
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </>
    );
  }

  function cards(section: CaseSection) {
    let position = 0;
    return section.blocks.map((block, index) => {
      if (block.type !== "cards") return <React.Fragment key={index}>{render(block.node, text)}</React.Fragment>;
      return (
        <ul key={index} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {block.cards.map((card) => {
            const second = position++ % 2 === 1;
            return (
              <li
                key={position}
                data-reveal="block"
                className={`flex flex-col gap-4 ${plate} ${padding} ${second ? `border-6 ${filled}` : frame}`}
              >
                {card.map((node, part) => (
                  <React.Fragment key={part}>
                    {render(node, {
                      ...(second ? filledElements : elements),
                      H3: plainElement("h3", "text-left text-lead font-semibold"),
                      P: plainElement("p", "text-body"),
                    })}
                  </React.Fragment>
                ))}
              </li>
            );
          })}
        </ul>
      );
    });
  }

  function content(section: CaseSection, look: Look, number: number) {
    // Label above the block: the tiles, the cards and the examples are the plates.
    if (look.kind === "tools" || look.kind === "cards" || look.kind === "prompts") {
      return (
        <>
          <Label title={section.title} number={number} />
          {look.kind === "prompts" && prompts(section)}
          {look.kind === "cards" && cards(section)}
          {look.kind === "tools" &&
            nodesOf(section.blocks).map((node, index) => (
              <React.Fragment key={index}>{tagName(node) === "ul" ? tools(node) : render(node, text)}</React.Fragment>
            ))}
        </>
      );
    }
    return (
      <div data-reveal="block" className={`border ${columns} ${plate} ${padding} ${look.surface}`}>
        <Label title={section.title} number={number} inverse={look.surface === filled} />
        <div
          className={`flex min-w-0 flex-col gap-4 lg:col-span-3 ${section.title ? "" : "lg:col-start-2"}`}
        >
          {body(section, look)}
        </div>
      </div>
    );
  }

  return (
    // isolate: the figures (-z-10) stay above the page background and behind the plates.
    <div className="isolate flex flex-col gap-8 pt-6">
      {sections.map((section, index) => {
        const key = section.title?.text.toLowerCase() ?? "";
        const number = sections.slice(0, index + 1).filter((item) => item.title).length;
        return (
          <section key={index} className="relative flex min-w-0 flex-col gap-6">
            {figures[key] && <Figure {...figures[key]} />}
            {content(section, looks[key] ?? { kind: "plate", surface: glass }, number)}
          </section>
        );
      })}
    </div>
  );
}

// An element inside a plate: the plate appears as one block.
function plainElement(tag: string, className: string) {
  return function PlateElement({ children, ...props }: { children?: React.ReactNode }) {
    return React.createElement(tag, { ...props, className }, children);
  };
}

const planList = plainElement("ul", "flex list-disc flex-col gap-2 pl-6 text-body marker:text-accent");
