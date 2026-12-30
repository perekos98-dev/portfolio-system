import { ArrowUpRight } from "@/components/sections/ArrowUpRight";
import { RevealLine } from "@/components/sections/RevealLine";
import { RevealMark } from "@/components/sections/RevealMark";
import { RiseWords } from "@/components/sections/RiseWords";
import Image from "next/image";

import orbits from "@/assets/hero-orbits.png";
import { TextLink } from "@/components/TextLink";
import { ContactForm } from "./ContactForm";

// A frosted plate (bg-surface/60 + backdrop-blur-md, no border) in the centre, max-w-content.
// Behind it the picture from the first screen (the uncropped file), still and without an entrance.
// - below 768: the picture is at the top, behind the plate, and shows about 100px above it. The box is
//   125% of the screen (the figure itself about 90%); -translate-y-1/6 takes off its transparent top
//   margin, so the figure starts where the section does (a still position, not motion);
// - 768+: the picture is wider than the plate and shows blurred through the glass.
// The section clips the picture (mostly its transparent margin), so the page never scrolls sideways.
// The picture is decorative (alt="", aria-hidden).
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mt-rhythm scroll-mt-8 overflow-hidden lg:mt-rhythm-wide"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-center md:items-center"
      >
        <Image
          src={orbits}
          alt=""
          sizes="(min-width: 1024px) 1280px, (min-width: 768px) 150vw, 125vw"
          className="h-auto w-5/4 max-w-page shrink-0 -translate-y-1/6 md:w-3/2 md:translate-y-0 lg:w-5/4"
        />
      </div>

      <div className="mx-auto w-full max-w-page px-4 pt-26 pb-8 md:px-8 md:pt-8">
        <div className="relative mx-auto flex w-full max-w-content flex-col gap-6 rounded-card bg-surface/60 p-6 backdrop-blur-md md:p-8">
          <div className="flex flex-col gap-3">
            <h2
              id="contact-heading"
              aria-label="04 Contact"
              data-reveal="title"
              className="flex items-center gap-2 text-caption font-normal uppercase text-ink"
            >
              <RevealMark className="border border-ink px-2">04</RevealMark>
              <RevealMark>—</RevealMark>
              <RiseWords scroll text="Contact" />
            </h2>
            <h3
              aria-label="Looking for a designer?"
              data-reveal="title"
              className="text-heading font-normal text-ink"
            >
              <RiseWords scroll text="Looking for a designer?" />
            </h3>
            <p data-reveal="block" className="text-body text-ink">
              Tell me about your project, freelance task or vacancy.
            </p>
          </div>
          <div data-reveal="block">
            <ContactForm fieldTone="canvas" />
          </div>
          <div className="relative flex flex-col items-start gap-3 pt-6 md:flex-row md:items-center md:justify-between md:gap-4">
            <RevealLine className="top-0 border-t border-line" />
            <p data-reveal="block" className="text-body text-ink">Other ways to get in touch</p>
            <div data-reveal="block" className="group">
              <TextLink href="/contact">
                Contact page
                <ArrowUpRight />
              </TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
