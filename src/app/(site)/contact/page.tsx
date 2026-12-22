import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Metadata } from "next";

import { ContactChannelsSection } from "@/components/sections/ContactChannelsSection";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntroSection } from "@/components/sections/ContactIntroSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "Contact — Taisiia Perekos" });

// Sections and their order: docs/contact.md. The header, the footer and the grid around the page
// come from src/app/(site)/layout.tsx; <main> takes the row between them. The space above the footer is
// the footer's own mt-section.
export default function Contact() {
  return (
    <PageTransition>
      <main className="col-start-1 row-start-1 min-w-0">
        <ScrollReveal>
          <ContactIntroSection />
          <ContactChannelsSection />
          <ContactFormSection />
        </ScrollReveal>
      </main>
    </PageTransition>
  );
}
