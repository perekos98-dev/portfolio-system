import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";

import { diskSource, getPreviewSource, type ContentSource } from "./preview";

// Cases from Keystatic for the site. Drafts are filtered out here, in one place: a draft reaches a
// list or a case page only in preview mode (src/lib/preview.ts), never generateStaticParams.

export type WorkImage = {
  src: string;
  width: number;
  height: number;
  /** A preview picture: next/image must not optimize it, the optimizer sends no cookies. */
  unoptimized?: boolean;
};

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
  draft: boolean;
};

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
export async function readImage(src: string, source: ContentSource): Promise<WorkImage> {
  const { width, height, orientation } = imageSize(await source.readPicture(src));
  // EXIF orientation 5-8: the picture is shown turned by 90 degrees.
  const turned = (orientation ?? 1) >= 5;
  const size = { width: turned ? height : width, height: turned ? width : height };
  if (!source.proxied) return { src, ...size };
  return { src: `/api/preview/image?src=${encodeURIComponent(src)}`, ...size, unoptimized: true };
}

/** Published cases, sorted by the "Order" field. In preview mode drafts are included. */
export async function getWorks(): Promise<Work[]> {
  const preview = await getPreviewSource();
  if (preview) return readWorks(preview, true);
  // Preview mode with an expired sign-in: published cases, read directly. The cache is off in
  // Draft Mode anyway, and Next.js reports an error for a cached call made after reading cookies.
  if ((await draftMode()).isEnabled) return readWorks(diskSource, false);
  return getPublishedWorks();
}

/** Published cases only, also in preview mode. */
export function getPublishedWorks(): Promise<Work[]> {
  return readPublishedWorks(contentVersion());
}

// The argument is only part of the cache key.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
async function readPublishedWorks(version: string): Promise<Work[]> {
  "use cache";
  cacheLife("max");

  return readWorks(diskSource, false);
}

async function readWorks(source: ContentSource, withDrafts: boolean): Promise<Work[]> {
  const entries = await source.reader.collections.work.all();
  const shown = entries
    .filter(({ entry }) => withDrafts || !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0));

  return Promise.all(
    shown.map(async ({ slug, entry }) => ({
      slug,
      title: entry.title,
      role: entry.role,
      year: entry.year as number,
      tags: [...entry.tags],
      summary: entry.summary,
      cover: await readImage(entry.cover as string, source),
      coverAlt: entry.coverAlt,
      ogImage: entry.ogImage,
      draft: entry.draft,
    })),
  );
}
