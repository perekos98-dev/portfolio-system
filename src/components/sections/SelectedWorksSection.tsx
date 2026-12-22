import { RiseWords } from "@/components/sections/RiseWords";
import { Button } from "@/components/Button";
import { getWorks } from "@/lib/work";
import { WorkCards } from "./WorkCards";

// Home page: cards of the first two published cases and a link to /work. No number in the heading,
// so the numbered sections keep theirs.
export async function SelectedWorksSection() {
  const works = (await getWorks()).slice(0, 2);
  if (works.length === 0) return null;

  return (
    <section id="works" aria-labelledby="works-heading" className="mt-section scroll-mt-8">
      <div className="mx-auto flex w-full max-w-page flex-col items-start gap-6 px-4 md:px-8">
        <h2
          id="works-heading"
          aria-label="Selected works"
          data-reveal="title"
          className="text-caption font-normal uppercase text-ink-muted"
        >
          <RiseWords scroll text="Selected works" />
        </h2>
        <div className="w-full">
          <WorkCards works={works} headingLevel="h3" reveal />
        </div>
        <div data-reveal="block">
          <Button variant="outline" href="/work">
            All works
          </Button>
        </div>
      </div>
    </section>
  );
}
