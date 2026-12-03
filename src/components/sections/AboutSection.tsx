import Image from "next/image";

import portrait from "@/assets/about-portrait.jpg";

const facts = [
  { label: "Directions", value: "Web, Mobile" },
  { label: "Experience", value: "Design agency" },
  { label: "Status", value: "Open to full-time and freelance" },
];

// White section (no band), so there are no two accent bands in a row.
// One grid, items placed by columns and rows only:
// - 375: one column in the order caption, portrait, paragraph, facts (order-*);
// - 768: three columns; the portrait takes the left third and spans two rows, the caption and
//   the paragraph sit in the right two thirds, the facts take the row below across the full width;
// - 1024+: twelve columns; the portrait takes 5 columns and both rows, the right 7 columns hold
//   the caption with the paragraph on top and the facts pressed to the bottom edge of the portrait.
// The portrait keeps aspect-4/5 on all widths: with aspect-auto the right column is lower than the
// photo is wide, so the vertical portrait would be cropped to a landscape strip. The portrait sets
// the row height and the facts are pressed to its bottom edge (self-end).
// The wrapper of the caption and the paragraph is display: contents on 375 (they are separate grid
// items there) and a real block from 768.
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mt-section scroll-mt-8">
      <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-8 px-4 md:grid-cols-3 md:px-8 lg:grid-cols-12">
        <div className="contents md:col-span-2 md:col-start-2 md:row-start-1 md:flex md:flex-col md:gap-6 lg:col-span-7 lg:col-start-6 lg:gap-8">
          <h2
            id="about-heading"
            className="flex items-center gap-2 text-caption font-normal uppercase text-ink-muted"
          >
            <span className="border border-ink-muted px-2">02</span>
            <span aria-hidden="true">—</span>
            About
          </h2>

          <p className="order-2 text-justify text-body font-normal text-ink hyphens-auto lg:text-lead">
            I&apos;m a Web &amp; Mobile UI/UX designer. I design websites and mobile apps. I worked
            at a design agency on websites, redesigns and interface improvements. In my projects I
            cover the full path: research, user flows, wireframes, a UI kit and final screens.
          </p>
        </div>

        <div className="relative order-1 aspect-4/5 overflow-hidden rounded-card md:col-start-1 md:row-span-2 md:row-start-1 lg:col-span-5">
          <Image
            src={portrait}
            alt="Stylised portrait of Taisiia Perekos"
            fill
            sizes="(min-width: 1280px) 520px, (min-width: 1024px) 42vw, (min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </div>

        <dl className="order-3 grid grid-cols-1 md:col-span-3 md:grid-cols-3 md:gap-6 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-end">
          {facts.map((fact) => (
            <div key={fact.label} className="border-t border-line py-3">
              <dt className="text-caption font-normal text-ink-muted">{fact.label}</dt>
              <dd className="text-body font-normal text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
