import Image from "next/image";

import orbitsCropped from "@/assets/hero-orbits-cropped.png";
import { ContactForm } from "./ContactForm";

// A panel on surface. The picture from the first screen lies behind the form card on the right and
// is cut by the edge of the panel (decorative, hidden on 375).
// - 375 / 768: one column, the form under the heading (the card is limited to max-w-content);
// - 1024+: two columns, the text on the left, the form card on the right.
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mt-section scroll-mt-8">
      <div className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="relative overflow-hidden rounded-card bg-surface p-6 md:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 hidden aspect-hero w-figure translate-x-1/4 -translate-y-1/2 md:block"
          >
            <Image src={orbitsCropped} alt="" fill sizes="42vw" className="object-contain" />
          </div>

          <div className="relative flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-start">
            <div className="flex flex-col gap-6">
              <h2
                id="contact-heading"
                className="flex items-center gap-2 text-caption font-normal uppercase text-ink-muted"
              >
                <span className="border border-ink-muted px-2">03</span>
                <span aria-hidden="true">—</span>
                Contact
              </h2>
              <h3 className="text-heading font-normal text-ink">Looking for a designer?</h3>
              <p className="text-body text-ink-muted">
                Tell me about your project, freelance task or vacancy.
              </p>
              <p className="text-body text-ink-muted">
                Prefer email?{" "}
                <a
                  href="mailto:perekos98@gmail.com"
                  className="text-ink underline underline-offset-4 outline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-ink"
                >
                  perekos98@gmail.com
                </a>
              </p>
            </div>

            <div className="w-full max-w-content lg:justify-self-end">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
