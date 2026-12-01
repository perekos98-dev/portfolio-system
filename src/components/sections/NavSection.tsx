import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

// Menu items lead to the sections of the home page (docs/homepage.md).
const menu = [
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// UA and ES do not switch the page yet: they are buttons, not links.
const languages = [
  { code: "en", label: "EN" },
  { code: "uk", label: "UA" },
  { code: "es", label: "ES" },
];

export function NavSection() {
  return (
    <header
      id="nav"
      className="relative flex flex-wrap items-center justify-between gap-2 py-4 md:grid md:grid-cols-3 md:gap-4 md:py-6"
    >
      <a
        href="#top"
        className="origin-left justify-self-start rounded-control text-lead font-semibold text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-safe:transition-transform motion-safe:hover:scale-105"
      >
        .perekos <span className="tracking-logo">T.</span>
      </a>
      <div className="md:justify-self-center">
        <Navigation
          items={menu}
          label="Main"
          menuLabel="Menu"
          closeLabel="Close"
        />
      </div>
      <div className="md:justify-self-end">
        <LanguageSwitcher languages={languages} defaultValue="en" />
      </div>
    </header>
  );
}
