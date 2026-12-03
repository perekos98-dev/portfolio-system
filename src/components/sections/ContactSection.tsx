import Image from "next/image";

import orbitsCropped from "@/assets/hero-orbits-cropped.png";
import { TextLink } from "@/components/TextLink";
import { ContactForm } from "./ContactForm";

// An outer panel: canvas, accent border, the picture from the first screen lies under two glass
// plates (bg-canvas/60 + backdrop-blur-md, no border; the only place where the system allows it).
// - 375: one column, plate 1 full width, plate 2 under it, the picture is hidden;
// - 768: one column (the plates are limited to max-w-content), the picture shows from behind on the right;
// - 1024+: five columns: plate 1 takes three (60%), plate 2 sits at the bottom right. The left part
//   of the picture is under plate 1 (blurred), the right part comes out and is sharp.
// The picture is decorative (alt="", aria-hidden, hidden on 375).
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mt-section scroll-mt-8">
      <div className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="relative overflow-hidden rounded-card border-4 border-accent bg-canvas p-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 hidden aspect-hero w-3/5 translate-x-1/4 -translate-y-1/2 md:block lg:translate-x-0"
          >
            <Image src={orbitsCropped} alt="" fill sizes="60vw" className="object-contain" />
          </div>

          <div className="relative flex flex-col gap-3 lg:grid lg:grid-cols-5">
            <div className="flex w-full max-w-content flex-col gap-8 rounded-card bg-canvas/60 p-6 backdrop-blur-md md:p-8 lg:col-span-3 lg:max-w-none">
              <div className="flex flex-col gap-6">
                <h2
                  id="contact-heading"
                  className="flex items-center gap-2 text-caption font-normal uppercase text-ink"
                >
                  <span className="border border-ink px-2">03</span>
                  <span aria-hidden="true">—</span>
                  Contact
                </h2>
                <h3 className="text-heading font-normal text-ink">Looking for a designer?</h3>
                <p className="text-body text-ink">
                  Tell me about your project, freelance task or vacancy.
                </p>
              </div>
              <ContactForm />
            </div>

            <div className="flex w-full max-w-content flex-col gap-3 self-end rounded-card bg-canvas/60 p-6 backdrop-blur-md md:p-8 lg:col-span-2 lg:col-start-4 lg:max-w-none">
              <p className="text-body text-ink">
                Prefer email?{" "}
                <TextLink href="mailto:perekos98@gmail.com">perekos98@gmail.com</TextLink>
              </p>
              <p className="text-caption text-ink">I reply within one working day.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
