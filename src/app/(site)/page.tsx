import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroFigure, HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { pageMetadata, SITE_TITLE } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: SITE_TITLE });

// Sections and their order: docs/homepage.md. The header, the footer and the grid around the page
// come from src/app/(site)/layout.tsx.
//
// How the first screen fills the viewport together with the header:
// - the grid's one explicit row is the first-screen row inside <main>;
// - <main> spans the first-screen row and the rows after it, and shares them (subgrid);
// - HeroFigure spans the header row and the first-screen row and is min-h-screen. Only the
//   first-screen row is flexible, so it alone grows: header + first screen = at least the viewport.
export default function Home() {
  return (
    <PageTransition>
      <HeroFigure />
      <main className="col-start-1 row-start-1 row-end-6 grid min-w-0 grid-rows-subgrid">
        <ScrollReveal>
          {/* First screen: fills the rest of the viewport under the header. */}
          <div className="mx-auto flex w-full max-w-page flex-col px-4 md:px-8 lg:justify-center">
            <HeroSection />
          </div>
          <SkillsSection />
          <SelectedWorksSection />
          <AboutSection />
          <ContactSection />
        </ScrollReveal>
      </main>
    </PageTransition>
  );
}
