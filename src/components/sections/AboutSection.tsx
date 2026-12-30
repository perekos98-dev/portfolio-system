import { RevealMark } from "@/components/sections/RevealMark";
import { RiseWords } from "@/components/sections/RiseWords";
import { ArrowUpRight } from "@/components/sections/ArrowUpRight";
import { Button } from "@/components/Button";

// An accent band from edge to edge with a white card inside (p-2, rounded-tile, as on /contact).
// The inner box takes back the band's 8px (-mx-2), so the caption, the text and the button stand on
// the same grid as the covers of "Selected works".
// - below 1024: text-body, aligned left, the button under it;
// - 1024+: larger thin justified text, the button at the right edge, level with its last line.
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mt-rhythm scroll-mt-8 bg-accent p-2 lg:mt-rhythm-wide"
    >
      <div className="rounded-tile bg-canvas py-8 lg:py-12">
        <div className="-mx-2">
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
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <p
                data-reveal="block"
                className="text-body font-normal text-ink lg:w-3/4 lg:text-justify lg:text-about lg:font-light lg:text-pretty"
              >
                I&apos;m a <span className="text-accent">Web &amp; Mobile UI/UX designer</span>. I
                design websites and mobile apps with a{" "}
                <span className="text-accent">logical structure</span>, so people can find what they
                are looking for. I came to design from{" "}
                <span className="text-accent">visual merchandising</span> and worked at a design
                agency.
              </p>
              <div data-reveal="block" className="shrink-0">
                <Button variant="primary" href="/about" className="group">
                  More about me
                  <ArrowUpRight />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
