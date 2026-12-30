import { RevealMark } from "@/components/sections/RevealMark";
import { RiseWords } from "@/components/sections/RiseWords";
import { Button } from "@/components/Button";

// White section (no band), so there are no two accent bands in a row. A caption, a short paragraph
// and an outline button to /about, one column at every width (the photo and the facts live on /about).
// - 375, 768: the paragraph (limited to max-w-content) with the button under it;
// - 1024+: the button stands to the right of the paragraph, level with the bottom of its last line.
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mt-rhythm scroll-mt-8 lg:mt-rhythm-wide">
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 md:px-8">
        <h2
          id="about-heading"
          aria-label="03 About"
          data-reveal="title"
          className="flex items-center gap-2 text-caption font-normal uppercase text-ink-muted"
        >
          <RevealMark className="border border-ink-muted px-2">03</RevealMark>
          <RevealMark>—</RevealMark>
          <span className="text-accent">
            <RiseWords scroll text="About" />
          </span>
        </h2>
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:gap-8">
          <p data-reveal="block" className="max-w-content text-body font-normal text-ink lg:text-lead">
            I&apos;m a Web &amp; Mobile UI/UX designer. I design websites and mobile apps with a
            logical structure, so people can find what they are looking for. I came to design from
            visual merchandising and worked at a design agency.
          </p>
          <div data-reveal="block">
            <Button variant="outline" href="/about" className="group">
              More about me
              <span
                aria-hidden="true"
                className="ml-2 inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-2"
              >
                →
              </span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
