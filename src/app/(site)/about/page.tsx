import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Metadata } from "next";

import { AboutCtaSection } from "@/components/sections/AboutCtaSection";
import { AboutExperienceSection } from "@/components/sections/AboutExperienceSection";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { AboutQuestionSection } from "@/components/sections/AboutQuestionSection";
import { AboutThinkingSection } from "@/components/sections/AboutThinkingSection";
import { AboutToolsSection } from "@/components/sections/AboutToolsSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "About — Taisiia Perekos" });

// Sections and their order: docs/about.md. The header, the footer and the grid around the page
// come from src/app/(site)/layout.tsx; <main> takes the row between them.
// -mb-section cancels the footer's top margin on this page only: the space above the footer is the
// bottom padding of the last section, about half of what it is elsewhere.
export default function About() {
  return (
    <PageTransition>
      <main className="col-start-1 row-start-1 -mb-section min-w-0">
        <ScrollReveal>
          <AboutIntroSection />
          <AboutQuestionSection />
          <AboutThinkingSection />
          <AboutExperienceSection />
          <AboutToolsSection />
          <AboutCtaSection />
        </ScrollReveal>
      </main>
    </PageTransition>
  );
}
