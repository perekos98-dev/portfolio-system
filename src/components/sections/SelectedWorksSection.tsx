import { RevealMark } from "@/components/sections/RevealMark";
import { RiseWords } from "@/components/sections/RiseWords";
import { getWorks } from "@/lib/work";
import { WorkCards } from "./WorkCards";

// Home page: covers of the first three published cases (by "Order"), each a link to the case.
// The caption is in the style of the other numbered sections.
export async function SelectedWorksSection() {
  const works = (await getWorks()).slice(0, 3);
  if (works.length === 0) return null;

  return (
    <section id="works" aria-labelledby="works-heading" className="mt-rhythm scroll-mt-8 lg:mt-rhythm-wide">
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 md:px-8">
        <h2
          id="works-heading"
          aria-label="02 Selected works"
          data-reveal="title"
          className="flex items-center gap-2 text-caption font-normal uppercase text-ink-muted"
        >
          <RevealMark className="border border-ink-muted px-2">02</RevealMark>
          <RevealMark>—</RevealMark>
          <span className="text-accent">
            <RiseWords scroll text="Selected works" />
          </span>
        </h2>
        <WorkCards works={works} variant="covers" reveal />
      </div>
    </section>
  );
}
