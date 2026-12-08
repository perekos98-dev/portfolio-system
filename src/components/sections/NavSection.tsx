import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

// Menu items lead to the sections of the home page (docs/layout.md).
const menu = [
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

// UA and ES do not switch the page yet: they are buttons, not links.
const languages = [
  { code: "en", label: "EN" },
  { code: "uk", label: "UA" },
  { code: "es", label: "ES" },
];

// The site header, outside <main>. row-end-1 puts it in its own grid row above the first screen
// (see src/app/layout.tsx).
// Narrow screens: logo and the Menu button in the first row, the language switcher in the second
// (basis-full). The open menu is positioned against the inner box (relative), so it lies over the
// page at the width of the content.
// From 768 px: one row. The logo and the switcher take equal flexible columns (flex-1) around the
// menu, so the menu is centred whenever there is room, and gap-6 keeps them apart when there is not.
export function NavSection() {
  return (
    <header id="nav" className="col-start-1 row-end-1">
      <div className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="relative flex flex-wrap items-center justify-between gap-2 py-4 md:flex-nowrap md:gap-6 md:py-6">
          <div className="flex md:flex-1">
            <Link
              href="/#top"
              className="origin-left rounded-control text-lead font-semibold text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-safe:transition-transform motion-safe:hover:scale-105"
            >
              .perekos <span className="tracking-logo">T.</span>
            </Link>
          </div>
          <Navigation
            items={menu}
            label="Main"
            menuLabel="Menu"
            closeLabel="Close"
          />
          <div className="basis-full md:flex md:flex-1 md:justify-end">
            <LanguageSwitcher languages={languages} defaultValue="en" />
          </div>
        </div>
      </div>
    </header>
  );
}
