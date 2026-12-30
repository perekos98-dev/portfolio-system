import Markdoc, { type RenderableTreeNode, type Tag } from "@markdoc/markdoc";

// The case text as the page lays it out (docs/work.md). Nothing is written in the content for this:
// the parts are found in the ordinary Markdoc tree.
// - text paragraphs before the first heading are the label above the title;
// - every h2 (or h1) starts a section; a heading with only a picture in it is not a section, its
//   picture stays in the text;
// - in "Key decisions" every h3 with the text under it is one card.

export type CaseBlock =
  | { type: "text"; node: RenderableTreeNode }
  | { type: "image"; node: Tag }
  | { type: "cards"; cards: RenderableTreeNode[][] };

export type CaseSection = {
  /** Missing for the text before the first section. */
  title?: { text: string; nodes: RenderableTreeNode[] };
  blocks: CaseBlock[];
};

const CARDS_SECTION = "key decisions";

export function textOf(node: RenderableTreeNode | RenderableTreeNode[]): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(textOf).join("");
  return Markdoc.Tag.isTag(node) ? node.children.map(textOf).join("") : "";
}

/** More Cyrillic letters than Latin ones. */
export function isUkrainian(text: string) {
  const cyrillic = text.match(/\p{Script=Cyrillic}/gu)?.length ?? 0;
  const latin = text.match(/\p{Script=Latin}/gu)?.length ?? 0;
  return cyrillic > latin;
}

const isImage = (node: RenderableTreeNode): node is Tag =>
  Markdoc.Tag.isTag(node) && node.name === "CaseImage";

const level = (node: RenderableTreeNode) =>
  Markdoc.Tag.isTag(node) && /^h[1-6]$/.test(node.name) ? Number(node.name[1]) : 0;

export function layoutCase(tree: RenderableTreeNode) {
  const nodes = [tree].flat(Infinity as 1) as RenderableTreeNode[];

  // The label: only when a heading follows, so a text without headings stays whole.
  let start = 0;
  const firstHeading = nodes.findIndex((node) => level(node) > 0);
  const isParagraph = (node: RenderableTreeNode) => Markdoc.Tag.isTag(node) && node.name === "p";
  if (firstHeading > 0 && nodes.slice(0, firstHeading).every(isParagraph)) start = firstHeading;
  const label = nodes.slice(0, start).map(textOf).join(" ").trim();

  const sections: CaseSection[] = [];
  let section: CaseSection = { blocks: [] };
  // The card that takes the next text, in "Key decisions".
  let card: RenderableTreeNode[] | null = null;
  const close = () => {
    if (section.title || section.blocks.length > 0) sections.push(section);
  };

  for (const node of nodes.slice(start)) {
    const depth = level(node);

    if (depth === 1 || depth === 2) {
      const { children } = node as Tag;
      const words = children.filter((child) => !isImage(child));
      const text = textOf(words).trim();
      card = null;
      if (text) {
        close();
        section = { title: { text, nodes: words }, blocks: [] };
      }
      for (const image of children.filter(isImage)) section.blocks.push({ type: "image", node: image });
      continue;
    }

    if (isImage(node)) {
      card = null;
      section.blocks.push({ type: "image", node });
      continue;
    }

    if (depth > 2 && section.title?.text.toLowerCase() === CARDS_SECTION) {
      card = [node];
      const last = section.blocks.at(-1);
      if (last?.type === "cards") last.cards.push(card);
      else section.blocks.push({ type: "cards", cards: [card] });
      continue;
    }

    if (card) card.push(node);
    else section.blocks.push({ type: "text", node });
  }
  close();

  return { label, sections };
}
