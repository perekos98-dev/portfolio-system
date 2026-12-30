import { RevealLine } from "@/components/sections/RevealLine";
import { RevealMark } from "@/components/sections/RevealMark";
import { RevealPhoto } from "@/components/sections/RevealPhoto";
import { RiseWords } from "@/components/sections/RiseWords";
import Image from "next/image";

import orbits from "@/assets/hero-orbits.png";
import { Button } from "@/components/Button";
import { ContactForm } from "./ContactForm";

// An outer panel: canvas, accent border, content centred. The picture from the first screen (the
// uncropped file, with its own transparent margin, so it never touches the panel edges) lies under
// ONE glass plate (bg-canvas/60 + backdrop-blur-md, no border; the only place where the system allows it).
// - 375: the plate takes the full panel width, the picture is hidden;
// - 768+: the plate is centred and limited to max-w-content; the picture is a bit wider than the
//   plate, so it is sharp at the plate's edges and shows blurred through the glass in the centre.
// The picture is decorative (alt="", aria-hidden, hidden on 375) and fits the panel by height.
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mt-rhythm scroll-mt-8 lg:mt-rhythm-wide">
      <div className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="relative flex items-center justify-center overflow-hidden rounded-card border-4 border-accent bg-canvas p-6 md:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 hidden md:inset-8 md:block"
          >
            <RevealPhoto className="h-full">
              <Image src={orbits} alt="" fill sizes="50vw" className="object-contain" />
            </RevealPhoto>
          </div>

          <div className="relative flex w-full max-w-content flex-col gap-6 rounded-card bg-canvas/60 p-6 backdrop-blur-md">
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
              <ContactForm />
            </div>
            <div className="relative flex flex-col items-start gap-3 pt-6 md:flex-row md:items-center md:justify-between md:gap-4">
              <RevealLine className="top-0 border-t border-line" />
              <p data-reveal="block" className="text-body text-ink">Other ways to get in touch</p>
              <div data-reveal="block">
                <Button variant="outline" href="/contact" className="group">
                  Contact page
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
        </div>
      </div>
    </section>
  );
}
