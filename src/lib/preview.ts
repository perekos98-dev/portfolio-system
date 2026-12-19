import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies, draftMode } from "next/headers";
import * as React from "react";

import keystaticConfig from "../../keystatic.config";

// Draft preview (docs/work.md). Where the cases are read from: the files of this deployment for
// visitors, or the latest content for the editor in preview mode (Next.js Draft Mode).
// On the live site the latest content is read from GitHub with the editor's own Keystatic token;
// in local mode it is the files on disk.

/** The branch Keystatic saves to. */
const BRANCH = "main";

const diskReader = createReader(process.cwd(), keystaticConfig);

export type ContentSource = {
  reader: Pick<typeof diskReader, "collections">;
  /** Bytes of a picture by its public address, e.g. /images/work/slug/cover.webp. */
  readPicture: (src: string) => Promise<Uint8Array>;
  /** Set when the pictures have to be served by the preview route instead of public/. */
  proxied: boolean;
};

const readPictureFromDisk = (src: string) =>
  readFile(path.join(process.cwd(), "public", decodeURI(src)));

export const diskSource: ContentSource = {
  reader: diskReader,
  readPicture: readPictureFromDisk,
  proxied: false,
};

const githubRepo =
  keystaticConfig.storage.kind === "github"
    ? (keystaticConfig.storage.repo as `${string}/${string}`)
    : null;

function githubFetch(url: string, token: string, accept = "application/vnd.github+json") {
  return fetch(`https://api.github.com/repos/${url}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: accept },
    cache: "no-store",
  });
}

/** A file of the public/ folder as it is in the repository now. */
export function fetchPublicFile(src: string, token: string) {
  const file = decodeURI(src).split("/").map(encodeURIComponent).join("/");
  return githubFetch(
    `${githubRepo}/contents/public${file}?ref=${BRANCH}`,
    token,
    "application/vnd.github.raw+json",
  );
}

/**
 * The token Keystatic saved in a cookie at sign-in, but only if its owner may write to the
 * repository: drafts are for editors. Null when there is no such token or it has expired.
 */
export const getEditorToken = React.cache(async (): Promise<string | null> => {
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token || !githubRepo) return null;
  const response = await githubFetch(githubRepo, token);
  if (!response.ok) return null;
  const repo = (await response.json()) as { permissions?: { push?: boolean } };
  return repo.permissions?.push ? token : null;
});

/** In local mode anyone at this computer is the editor, on GitHub a valid token is needed. */
export async function canPreview() {
  return githubRepo === null || (await getEditorToken()) !== null;
}

/** The latest content, drafts included. Null outside preview mode: cookies are not read then. */
export async function getPreviewSource(): Promise<ContentSource | null> {
  if (!(await draftMode()).isEnabled) return null;
  if (!githubRepo) return diskSource;

  const token = await getEditorToken();
  if (!token) return null;

  return {
    reader: createGitHubReader(keystaticConfig, { repo: githubRepo, ref: BRANCH, token }),
    readPicture: async (src) => {
      const response = await fetchPublicFile(src, token);
      if (!response.ok) throw new Error(`Failed to fetch ${src}: ${response.status}`);
      return new Uint8Array(await response.arrayBuffer());
    },
    proxied: true,
  };
}
