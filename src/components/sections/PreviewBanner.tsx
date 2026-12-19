import { draftMode } from "next/headers";

import { exitPreview } from "@/app/actions/preview";
import { Button } from "@/components/Button";
import { canPreview } from "@/lib/preview";

// Shown only in preview mode, stuck to the bottom of the screen. The editor's interface, so it is
// in Ukrainian.
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;
  const allowed = await canPreview();

  return (
    <aside lang="uk" className="sticky bottom-0 z-40 border-t border-line bg-surface">
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-4 px-4 py-3 md:px-8">
        <p className="text-body text-ink">
          {allowed
            ? "Режим превʼю: чернетки видно лише вам."
            : "Вхід у Keystatic завершився, чернетки не показано. Увійдіть у /keystatic ще раз."}
        </p>
        <form action={exitPreview}>
          <Button type="submit" variant="secondary">
            Вийти з превʼю
          </Button>
        </form>
      </div>
    </aside>
  );
}
