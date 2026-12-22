import Image from "next/image";

import { RevealDown } from "@/components/sections/RevealDown";
import { RiseLetters } from "@/components/sections/RiseLetters";
import portrait from "@/assets/about-portrait.jpg";

// The h1 rows; the letters rise one by one, the delay counts through all four rows (motion-safe).
const rows = ["TAISIIA", "PEREKOS", "UI/UX", "DESIGNER"];
const STEP_MS = 35;
// Entrance delays in ms: the label and the letters start at once, then the photo, then the text.
const PHOTO_DELAY_MS = 200;
const TEXT_DELAY_MS = 400;
const offsets = rows.map((_, i) => rows.slice(0, i).join("").length);

// Four accent corner brackets around the photo.
const corners = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

// - 375, 768: one column: label, heading, photo (half width), paragraph (full width);
// - 1024: two columns. The heading is as wide as its longest word, on the right; the photo and the
//   paragraph take the rest, so the paragraph ends just before the heading;
// - 1440: the same, the heading takes the right half.
// From 1024 the label stands left of the heading (right-full), its top level with the top of the
// letters: lg:top-2 with lg:leading-none against the heading's leading-display. The photo with its
// brackets takes 4/7 of the left column; the paragraph may end below the heading, that is intended.
export function AboutIntroSection() {
  return (
    <section id="about-intro" aria-labelledby="about-intro-heading">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-4 pt-4 md:px-8 md:pt-8 lg:flex-row-reverse lg:items-start lg:gap-4">
        <div className="relative flex flex-col gap-4 lg:shrink-0 xl:w-1/2">
          <p className="text-caption text-accent motion-safe:animate-enter lg:absolute lg:right-full lg:top-2 lg:mr-4 lg:whitespace-nowrap lg:leading-none">
            [ ABOUT ]
          </p>
          <h1
            id="about-intro-heading"
            aria-label="TAISIIA PEREKOS UI/UX DESIGNER"
            className="text-heading font-bold text-ink md:text-display lg:leading-display xl:text-display-xl"
          >
            {rows.map((row, i) => (
              <span key={row} aria-hidden="true" className="block overflow-hidden whitespace-nowrap">
                <RiseLetters text={row} step={STEP_MS} offset={offsets[i]} />
              </span>
            ))}
          </h1>
        </div>

        <div className="flex flex-col gap-8 lg:min-w-0 lg:flex-1 lg:gap-4">
          <div className="w-1/2 lg:w-4/7">
            <RevealDown delay={PHOTO_DELAY_MS} slow>
              <div className="relative p-3 lg:p-4">
                <div className="relative aspect-4/5">
                  <Image
                    src={portrait}
                    alt="Neon-lit portrait of Taisiia Perekos"
                    fill
                    loading="eager"
                    sizes="(min-width: 1280px) 306px, (min-width: 1024px) 23vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {corners.map((corner) => (
                  <span
                    key={corner}
                    aria-hidden="true"
                    className={`absolute size-6 border-accent ${corner}`}
                  />
                ))}
              </div>
            </RevealDown>
          </div>
          <p
            className="text-justify text-body text-ink hyphens-auto motion-safe:animate-enter lg:text-intro"
            style={{ animationDelay: `${TEXT_DELAY_MS}ms` }}
          >
            I came to digital design from visual merchandising. There I combined products in layers,
            with matching items close by, to cover what a shopper needed. Now I design websites and
            mobile apps with a logical structure, so people can find what they are looking for.
          </p>
        </div>
      </div>
    </section>
  );
}
