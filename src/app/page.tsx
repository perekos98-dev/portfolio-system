import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroFigure, HeroSection } from "@/components/sections/HeroSection";
import { NavSection } from "@/components/sections/NavSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

// Sections and their order: docs/homepage.md.
//
// The page is a one-column grid, so the header can sit outside <main> and the first screen still
// fills the viewport together with it:
// - grid-rows-1 makes one explicit row, minmax(0, 1fr): the first-screen row inside <main>;
// - the header ends on line 1 (row-end-1), so it gets its own implicit row before it;
// - <main> spans the first-screen row and the rows after it, and shares them (subgrid);
// - HeroFigure spans the header row and the first-screen row and is min-h-screen. Only the
//   first-screen row is flexible, so it alone grows: header + first screen = at least the viewport.
// The footer is placed automatically in the row after <main>.
export default function Home() {
  return (
    <div
      id="top"
      className="relative isolate grid grid-rows-1 overflow-x-clip"
    >
      <NavSection />
      <HeroFigure />
      <main className="col-start-1 row-start-1 row-end-5 grid min-w-0 grid-rows-subgrid">
        {/* First screen: fills the rest of the viewport under the header. */}
        <div className="mx-auto flex w-full max-w-page flex-col px-4 md:px-8 lg:justify-center">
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
