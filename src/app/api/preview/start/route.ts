import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { canPreview } from "@/lib/preview";

// The "Preview" link of a case in Keystatic (previewUrl): turns preview mode on and opens the case.
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return new Response("Wrong page address.", { status: 400 });
  }
  if (!(await canPreview())) {
    return new Response(
      "Preview is only for editors. Sign in at /keystatic (or reload it) and open the preview again.",
      { status: 401 },
    );
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
