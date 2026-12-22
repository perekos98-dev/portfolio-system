import { RiseWords } from "@/components/sections/RiseWords";
import { ContactForm } from "./ContactForm";

// Between the accent block and the accent footer, so they do not merge. The space before the
// footer is the footer's own mt-section. A compact block in the centre (max-w-compact), not the
// full page width.
// - 375, 768: one column, heading and two short lines above the form;
// - 1024+: 12 columns, heading and lines on the left (5), the form on the right (7).
export function ContactFormSection() {
  return (
    <section id="contact-form" aria-labelledby="contact-form-heading" className="mt-section-compact">
      <div className="mx-auto grid w-full max-w-compact grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          <h2
            id="contact-form-heading"
            aria-label="Or write here"
            data-reveal="title"
            className="text-heading font-normal text-ink"
          >
            <RiseWords scroll text="Or write" />{" "}
            <span className="text-accent">
              <RiseWords scroll text="here" />
            </span>
          </h2>
          <div data-reveal="block" className="flex flex-col gap-2 text-caption text-ink-muted">
            <p>Three fields, nothing else.</p>
            <p>I reply within one working day.</p>
          </div>
        </div>
        <div data-reveal="block" className="w-full max-w-content lg:col-span-7 lg:max-w-none">
          <ContactForm showFallbackContact={false} />
        </div>
      </div>
    </section>
  );
}
