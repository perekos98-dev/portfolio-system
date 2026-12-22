import { FooterTransition } from "@/components/motion/FooterTransition";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Metadata } from "next";
import { FooterSection } from "@/components/sections/FooterSection";
import { NavSection } from "@/components/sections/NavSection";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { pageMetadata, SITE_TITLE, SITE_URL } from "@/lib/metadata";
import { inter } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title: SITE_TITLE }),
};

// The header and the footer are here only, pages do not repeat them (docs/layout.md).
//
// The wrapper is a one-column grid, and the page's elements are its direct children, between the
// header and the footer:
// - grid-rows-1 makes one explicit row, minmax(0, 1fr);
// - the header ends on line 1 (row-end-1), so it gets its own implicit row before it;
// - the footer is placed automatically in the row after the page content.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-canvas font-sans text-ink">
        <div
          id="top"
          className="relative isolate grid grid-rows-1 overflow-x-clip"
        >
          <NavSection />
          {children}
          <ScrollReveal>
            <FooterTransition>
              <FooterSection />
            </FooterTransition>
          </ScrollReveal>
        </div>
        {/* Outside the grid, so it does not take a row of the page. */}
        <PreviewBanner />
      </body>
    </html>
  );
}
