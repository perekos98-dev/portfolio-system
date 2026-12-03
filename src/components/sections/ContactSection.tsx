import Image from "next/image";

import orbits from "@/assets/hero-orbits.png";
import { TextLink } from "@/components/TextLink";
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
    <section id="contact" aria-labelledby="contact-heading" className="mt-section scroll-mt-8">
      <div className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="relative flex items-center justify-center overflow-hidden rounded-card border-4 border-accent bg-canvas p-6 md:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 hidden md:inset-8 md:block"
          >
            <Image src={orbits} alt="" fill sizes="50vw" className="object-contain" />
          </div>

          <div className="relative flex w-full max-w-content flex-col gap-6 rounded-card bg-canvas/60 p-6 backdrop-blur-md">
            <div className="flex flex-col gap-3">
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
            <div className="flex flex-col gap-2 border-t border-line pt-4 text-caption text-ink">
              <p>
                Prefer email?{" "}
                <TextLink href="mailto:perekos98@gmail.com">perekos98@gmail.com</TextLink>
              </p>
              <p>I reply within one working day.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
