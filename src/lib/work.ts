import { readdirSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import { imageSize } from "image-size";
import { cacheLife } from "next/cache";

import keystaticConfig from "../../keystatic.config";

// Cases from Keystatic for the site. Drafts are filtered out here, in one place: nothing else
// reads the collection, so a draft cannot reach a list, a case page or generateStaticParams.

export type WorkImage = { src: string; width: number; height: number };

export type Work = {
  slug: string;
  title: string;
  role: string;
  year: number;
  tags: string[];
  summary: string;
  cover: WorkImage;
  coverAlt: string;
  ogImage: string | null;
};

const reader = createReader(process.cwd(), keystaticConfig);

// Content is fixed for a deployment, so it is cached for good. In development the cache key also
// carries the time of the latest change in the content folders, so edits made in /keystatic show up
// on the next reload. The files are checked synchronously: an async read outside the cache would
// make the pages dynamic.
export function contentVersion(): string {
  if (process.env.NODE_ENV !== "development") return "";

  const latest = ["content/work", "public/images/work"].flatMap((folder) => {
    const root = path.join(process.cwd(), folder);
    return ["", ...readdirSync(root, { recursive: true, encoding: "utf8" })].map(
      (name) => statSync(path.join(root, name)).mtimeMs,
    );
  });
  return String(Math.max(...latest));
}

/** Real width and height of a picture in public/, as next/image needs them. */
export async function readImage(src: string): Promise<WorkImage> {
  const file = await readFile(path.join(process.cwd(), "public", decodeURI(src)));
  const { width, height, orientation } = imageSize(file);
  // EXIF orientation 5-8: the picture is shown turned by 90 degrees.
  const turned = (orientation ?? 1) >= 5;
  return { src, width: turned ? height : width, height: turned ? width : height };
}

/** Published cases, sorted by the "Order" field. */
export function getPublishedWorks(): Promise<Work[]> {
  return readPublishedWorks(contentVersion());
}

// The argument is only part of the cache key.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
async function readPublishedWorks(version: string): Promise<Work[]> {
  "use cache";
  cacheLife("max");

  const entries = await reader.collections.work.all();
  const published = entries
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0));

  return Promise.all(
    published.map(async ({ slug, entry }) => ({
      slug,
      title: entry.title,
      role: entry.role,
      year: entry.year as number,
      tags: [...entry.tags],
      summary: entry.summary,
      cover: await readImage(entry.cover as string),
      coverAlt: entry.coverAlt,
      ogImage: entry.ogImage,
    })),
  );
}
