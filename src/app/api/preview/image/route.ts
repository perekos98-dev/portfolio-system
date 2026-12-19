import { draftMode } from "next/headers";
import { connection } from "next/server";

import { fetchPublicFile, getEditorToken } from "@/lib/preview";

// A case picture from GitHub for preview mode: a picture uploaded after the latest deployment is
// not in public/ yet.
const types: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  svg: "image/svg+xml",
  webp: "image/webp",
};

export async function GET(request: Request) {
  // Without this the route is prerendered at build time: outside Draft Mode it returns before it
  // reads anything from the request, so that "Not found" is saved and served as a static page.
  await connection();
  const notFound = new Response("Not found", { status: 404 });
  if (!(await draftMode()).isEnabled) return notFound;

  const src = new URL(request.url).searchParams.get("src") ?? "";
  const type = types[src.split(".").pop()?.toLowerCase() ?? ""];
  if (!type || !src.startsWith("/images/work/") || /(^|\/)\.\.?(\/|$)|%|\\/.test(src)) {
    return notFound;
  }

  const token = await getEditorToken();
  if (!token) return notFound;
  const file = await fetchPublicFile(src, token);
  if (!file.ok) return notFound;

  return new Response(file.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      // An SVG opened directly must not run scripts on the site's address.
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
