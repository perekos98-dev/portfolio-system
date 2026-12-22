import { RevealPhoto } from "@/components/sections/RevealPhoto";
import { RiseWords } from "@/components/sections/RiseWords";
import Image from "next/image";

import orbits from "@/assets/hero-orbits.png";

const matte = "border-accent bg-canvas/60 text-ink backdrop-blur-md";

const cards = [
  { number: "01", title: "Logical structure first", style: matte },
  { number: "02", title: "Minimal and easy to use", style: matte },
  { number: "03", title: "The topic shapes the style", style: "border-accent bg-accent text-canvas" },
];

// The figure is about three times as tall as a card. Its box is bigger still, because the file has
// wide transparent margins.
// - 375, 768: one column; the figure is behind cards 01 and 02, below the heading;
// - 1024+: three columns. The heading stands over the third card and may stick out to the left
//   (flex + justify-end), staying on one line. The figure is centred on cards 01 and 02; the extra
//   space above and below keeps it off the band above and the next heading.
export function AboutThinkingSection() {
  return (
    <section id="about-thinking" aria-labelledby="about-thinking-heading" className="mt-section-compact">
      <div className="mx-auto flex w-full max-w-page flex-col gap-3 px-4 md:px-8 lg:py-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-6">
          <div className="lg:col-start-3 lg:flex lg:justify-end">
            <h2
              id="about-thinking-heading"
              aria-label="HOW I THINK"
              data-reveal="title"
              className="whitespace-nowrap text-title font-normal text-ink"
            >
              <RiseWords scroll text="HOW I" />{" "}
              <span className="text-accent">
                <RiseWords scroll text="THINK" />
              </span>
            </h2>
          </div>
        </div>

        <div className="relative lg:mb-section-compact">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-1/3 -top-1/5 h-5/4 md:-inset-x-1/6 md:h-4/3 lg:-inset-y-3/2 lg:-left-1/6 lg:right-1/6 lg:h-auto xl:-inset-y-7/4"
          >
            {/* The float is outside the reveal box, so the turning figure is never cut by it. */}
            <div className="h-full motion-safe:animate-float">
              <RevealPhoto className="h-full">
                <Image
                  src={orbits}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) 80vw, (min-width: 768px) 400px, 120vw"
                  className="object-contain"
                />
              </RevealPhoto>
            </div>
          </div>

          <ol className="relative grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
            {cards.map((card) => (
              <li
                key={card.number}
                data-reveal="block"
                className={`flex flex-col gap-8 rounded-card border p-6 lg:p-8 ${card.style}`}
              >
                <span className="text-caption">{card.number}</span>
                <h3 className="text-lead font-semibold">{card.title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
