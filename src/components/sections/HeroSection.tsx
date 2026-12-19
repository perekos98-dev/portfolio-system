import Image from "next/image";
import { LabelList } from "@/components/LabelList";
import { HeroActions } from "./HeroActions";
import orbits from "@/assets/hero-orbits.png";
import orbitsCropped from "@/assets/hero-orbits-cropped.png";

// The figure from 768 px. It lives outside <main> (decorative, aria-hidden), in a box that spans the
// header row and the first-screen row of the page grid (see src/app/(site)/page.tsx) and makes them at least
// as tall as the viewport. It is relative and as wide as the page, so the
// figure keeps its width and right edge against the whole screen.
// - 768 px: the figure is placed in the first-screen row (row 2 of the box), top-6 under the header,
//   so it never goes under the header.
// - From 1024 px: it spans both rows and is centred in them (inset-y-0 with self-center). The visible
//   part of the picture is a little smaller than its box and the button sits on the baseline of the
//   heading, so a small shift (mb-6 / mb-8 and a fraction of the figure's own height) centres the
//   visible figure exactly between the language switcher and the button.
export function HeroFigure() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -z-10 col-start-1 -row-start-3 row-end-2 grid grid-rows-subgrid"
    >
      {/* Spans both rows: header + first screen are at least as tall as the viewport. A subgrid's own
          height does not size the rows, its children do, so the min-height sits on this child. */}
      <div className="row-start-1 row-end-3 min-h-screen" />
      <div className="hidden aspect-hero md:absolute md:-right-8 md:top-6 md:row-start-2 md:block md:w-figure lg:row-start-1 lg:row-end-3 lg:inset-y-0 lg:mb-6 lg:-translate-y-1/120 lg:self-center xl:mb-8">
        <Image
          src={orbits}
          alt=""
          fill
          sizes="53vw"
          className="object-contain motion-safe:animate-turn"
        />
      </div>
    </div>
  );
}

// Renders inside the first-screen container of the page (a flex column that fills the first-screen row,
// centred from 1024 px). The large figure is HeroFigure, outside this section.
export function HeroSection() {
  return (
    <>
      <section
        id="hero"
        className="flex flex-1 flex-col gap-4 pb-4 pt-2 md:gap-8 md:pb-8 md:pt-8"
      >
        <div className="relative z-10 my-auto flex flex-col gap-4 md:gap-8">
          <p className="max-w-lead text-lead text-ink-muted">
            I design intuitive websites and mobile experiences that connect
            user needs with business goals.
          </p>
          <LabelList
            items={["WEBSITES", "WEB SERVICES", "MOBILE APPS"]}
            label="What I design"
          />
        </div>

        {/* Narrow screens: the figure cropped to its own bounds fills the container. */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative aspect-hero w-full md:hidden"
        >
          <Image
            src={orbitsCropped}
            alt=""
            fill
            sizes="100vw"
            className="object-contain motion-safe:animate-turn"
          />
        </div>

        {/* From 1024 px: a two-row grid. The heading spans both rows, so each row is exactly one
            line of the heading, and the button sits in the second row, on the baseline of its last line. */}
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 md:gap-8 lg:grid lg:grid-flow-col lg:grid-rows-2 lg:items-stretch lg:gap-y-0">
          <h1 className="text-heading max-md:font-semibold md:font-bold lg:row-span-2 lg:self-baseline-last xl:text-display">
            WEB &amp; MOBILE
            <br />
            <span className="text-accent">UI/UX</span> DESIGNER.
          </h1>
          {/* The inner box is inline-block with overflow hidden, so its baseline is its bottom edge:
              the grid then puts the bottom of the button on the baseline of the heading letters.
              p-2 with -m-2 keeps room for the focus outline and the hover scale. */}
          <div className="lg:row-start-2 lg:self-baseline-last lg:leading-0">
            <div className="lg:-m-2 lg:inline-block lg:overflow-hidden lg:p-2">
              <HeroActions />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
