import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { NavSection } from "@/components/sections/NavSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

// Sections and their order: docs/homepage.md.
export default function Home() {
  return (
    <div className="relative isolate overflow-x-clip">
      <main>
        {/* First screen: navigation and hero fill the viewport. */}
        <div
          id="top"
          className="mx-auto flex min-h-screen w-full max-w-page flex-col px-4 md:px-8 lg:justify-center"
        >
          <NavSection />
          <HeroSection />
        </div>
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}
