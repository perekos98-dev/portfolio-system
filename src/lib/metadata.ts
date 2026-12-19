import type { Metadata } from "next";

/** Address of the live site: relative picture addresses in metadata are completed with it. */
export const SITE_URL = "https://portfolio-system-eight.vercel.app";

/** The shared sharing picture, for pages that have none of their own. */
const DEFAULT_OG_IMAGE = "/og-default.jpg";

export const SITE_TITLE = "Taisiia Perekos — Web & Mobile UI/UX Designer";
export const SITE_DESCRIPTION = "Portfolio of Taisiia Perekos, Web & Mobile UI/UX Designer.";

// Next.js does not merge openGraph between a layout and a page: a page's object replaces the whole
// one. So every page builds it here in full, picture included.
export function pageMetadata({
  title,
  description = SITE_DESCRIPTION,
  image,
}: {
  title: string;
  description?: string;
  image?: string | null;
}): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      title,
      description,
      images: [image || DEFAULT_OG_IMAGE],
    },
  };
}
