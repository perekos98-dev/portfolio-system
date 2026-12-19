import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";

import type { ContentSource } from "./preview";
import { readImage } from "./work";

/**
 * The case text as a Markdoc tree, plus the real sizes of its pictures.
 * Call it only for a slug from the list of works (see getWorks).
 */
export async function getWorkContent(slug: string, source: ContentSource) {
  const entry = await source.reader.collections.work.read(slug);
  if (!entry) return null;
  const { node } = await entry.content();

  const sources = new Set<string>();
  for (const child of node.walk()) {
    const src = child.type === "image" ? child.attributes.src : null;
    if (typeof src === "string" && src.startsWith("/")) sources.add(src);
  }
  const images = await Promise.all(
    [...sources].map(async (src) => [src, await readImage(src, source)] as const),
  );

  return {
    tree: Markdoc.transform(node, config),
    // Keyed by the address written in the case text; the image may have another one in preview.
    sizes: new Map(images),
  };
}

// A picture sits inside a paragraph in Markdoc, but on the page it is wider than the text column.
// So a paragraph with pictures is split: text runs stay paragraphs, each picture stands on its
// own, in the same order as in the admin.
function splitParagraph(node: Node, markdocConfig: Config): RenderableTreeNode[] {
  const inline = node.children.flatMap((child) =>
    child.type === "inline" ? child.children : [child],
  );
  const blocks: RenderableTreeNode[] = [];
  let run: RenderableTreeNode[] = [];
  const closeRun = () => {
    if (run.some((part) => typeof part !== "string" || part.trim())) {
      blocks.push(new Markdoc.Tag("p", {}, run));
    }
    run = [];
  };
  for (const child of inline) {
    const rendered = Markdoc.transform(child, markdocConfig);
    if (child.type === "image") {
      closeRun();
      blocks.push(rendered as RenderableTreeNode);
    } else {
      run.push(...[rendered].flat());
    }
  }
  closeRun();
  return blocks;
}

const config: Config = {
  nodes: {
    document: { ...Markdoc.nodes.document, render: undefined },
    paragraph: {
      ...Markdoc.nodes.paragraph,
      // Markdoc types a transform as one node or a list; a list is flattened into the parent.
      transform: splitParagraph,
    },
    image: { ...Markdoc.nodes.image, render: "CaseImage" },
  },
};
