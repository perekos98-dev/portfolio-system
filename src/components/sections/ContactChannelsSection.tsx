import Image from "next/image";

import orbits from "@/assets/hero-orbits.png";
import { CopyEmailButton } from "./CopyEmailButton";

const EMAIL = "perekos98@gmail.com";

const tile = "rounded-tile bg-canvas p-4 md:p-6";

// A link tile: the whole tile is the link; on hover everything turns ink/canvas.
const linkTile =
  `${tile} group relative flex flex-col justify-between gap-6 text-ink outline-offset-2 ` +
  "hover:bg-ink hover:text-canvas focus-visible:outline-2 focus-visible:outline-ink";

function ChannelLink({
  href,
  label,
  name,
  caption,
  className,
}: {
  href: string;
  label: string;
  name: string;
  caption: string;
  className: string;
}) {
  return (
    <a
      href={href}
      data-reveal="block"
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkTile} ${className}`}
    >
      <span className="text-caption text-ink-muted group-hover:text-canvas">{label}</span>
      <span
        aria-hidden="true"
        className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-control border border-current md:right-6 md:top-6"
      >
        ↗
      </span>
      <span className="flex flex-col">
        <span className="text-lead font-semibold">{name}</span>
        <span className="text-caption text-ink-muted group-hover:text-canvas">{caption}</span>
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

// The accent block runs edge to edge (no max-w-page): the tiles sit in a p-2 field with gap-2, and
// the gap shows the accent as thin lines.
// - 1024+: 4 columns. Email takes 3, the figure the 4th column over two rows, the rest one each;
// - 768: 2 columns: Email, Behance + LinkedIn, Reply time + the figure;
// - 375: one column: Email, figure, Behance, LinkedIn, Reply time. Only the visual order changes
//   (order-*); in the DOM the figure is last.
export function ContactChannelsSection() {
  return (
    <section id="contact-channels" aria-labelledby="contact-channels-heading" className="bg-accent p-2">
      <h2 id="contact-channels-heading" className="sr-only">
        Contact channels
      </h2>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
        <div
          data-reveal="block"
          className={`${tile} order-1 flex flex-col items-start gap-6 md:order-none md:col-span-2 lg:col-span-3`}
        >
          <p className="text-caption text-ink-muted">/ EMAIL</p>
          <a
            href={`mailto:${EMAIL}`}
            className="text-lead text-ink underline underline-offset-4 outline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-ink"
          >
            <span className="whitespace-nowrap font-light">perekos98</span>
            <wbr />
            <span className="whitespace-nowrap font-normal">@gmail.com</span>
          </a>
          <CopyEmailButton email={EMAIL} />
        </div>

        <ChannelLink
          href="https://www.behance.net/81eaad19"
          label="/ BEHANCE"
          name="Behance"
          caption="My design projects"
          className="order-3 md:order-none"
        />
        <ChannelLink
          href="https://www.linkedin.com/in/taya-perekos/"
          label="/ LINKEDIN"
          name="LinkedIn"
          caption="Work and experience"
          className="order-4 md:order-none"
        />

        <div data-reveal="block" className={`${tile} order-5 flex flex-col justify-between gap-6 md:order-none`}>
          <p className="text-caption text-ink-muted">( REPLY TIME )</p>
          <div className="flex flex-col">
            <p className="text-heading font-bold">1 DAY</p>
            <p className="text-caption text-ink-muted">Within one working day</p>
          </div>
        </div>

        <div
          data-reveal="block"
          className="relative order-2 aspect-cover overflow-hidden rounded-tile bg-canvas md:order-none lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:aspect-auto"
        >
          <div aria-hidden="true" className="absolute inset-0 motion-safe:animate-float">
            <Image
              src={orbits}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
              className="object-contain"
            />
          </div>
          <p className="absolute inset-x-2 bottom-2 rounded-tile bg-canvas/60 p-4 text-caption text-ink backdrop-blur-md">
            Open to full-time and freelance
          </p>
        </div>
      </div>
    </section>
  );
}
