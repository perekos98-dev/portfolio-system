import { RevealLine } from "@/components/sections/RevealLine";
import { RiseWords } from "@/components/sections/RiseWords";
import Image from "next/image";

import { Button } from "@/components/Button";
import orbits from "@/assets/hero-orbits.png";

// A compact section under a thin line, with two slowly floating copies of the figure: one peeks
// out of the top left corner, one out of the bottom right (cut at the side only, it is inside the
// section by height). The outer box places a figure, the inner one animates it. overflow-hidden
// keeps them from causing horizontal scroll.
// The paddings leave the figures room, so they do not cover the text and the button: on 375 the top
// one is above the text, from 768 the text is indented (md:pl-section) and the figure is beside it.
// The space down to the footer is the section's own bottom padding: the page cancels the footer's
// margin (src/app/about/page.tsx).
// - 375, 768: one column on the left;
// - 1024+: text on the left, the button on the right.
export function AboutCtaSection() {
  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-heading"
      className="relative mt-section-compact overflow-hidden pb-section-compact"
    >
      <RevealLine className="top-0 border-t border-line" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-1/2 -translate-x-1/4 -translate-y-3/5 md:w-3/8 md:-translate-x-1/3 md:-translate-y-1/3 xl:w-3/10"
      >
        <div className="motion-safe:animate-float">
          <Image src={orbits} alt="" sizes="50vw" className="h-auto w-full" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-1/2 translate-x-2/5 md:w-3/8 md:translate-x-1/4 lg:translate-x-2/5 lg:translate-y-1/12 xl:w-3/10"
      >
        <div className="motion-safe:animate-float-reverse">
          <Image src={orbits} alt="" sizes="50vw" className="h-auto w-full" />
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-page px-4 pb-8 pt-8 md:px-8 lg:pt-6">
        <div className="flex flex-col items-start gap-8 pt-8 md:pl-section lg:flex-row lg:items-end lg:justify-between lg:pr-section lg:pt-6">
          <div className="flex flex-col gap-4 pl-4 lg:pl-8">
            <h2
              id="about-cta-heading"
              aria-label="LET'S TALK."
              data-reveal="title"
              className="flex flex-col"
            >
              <span className="-mb-2 block text-title font-normal text-ink">
                <RiseWords scroll text="LET'S" />
              </span>
              <span className="-mt-3 block text-display text-accent">
                <RiseWords scroll text="TALK." />
              </span>
            </h2>
            <p data-reveal="block" className="text-body text-ink">Got a project or a role in mind?</p>
          </div>
          <div className="flex flex-col items-start gap-3 pl-4 lg:pl-0">
            <div data-reveal="block">
              <Button variant="outline" href="/contact">
                Contact me →
              </Button>
            </div>
            <p data-reveal="block" className="text-caption text-ink-muted">Open to full-time and freelance</p>
          </div>
        </div>
      </div>
    </section>
  );
}
