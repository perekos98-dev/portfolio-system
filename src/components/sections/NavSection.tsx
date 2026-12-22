import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

// Menu items. The active one is found by the current route inside Navigation; Skills is an anchor
// of the home page, so it is never active (docs/layout.md).
const menu = [
  { label: "Works", href: "/work" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// UA and ES do not switch the page yet: they are buttons, not links.
const languages = [
  { code: "en", label: "EN" },
  { code: "uk", label: "UA" },
  { code: "es", label: "ES" },
];

// The site header, outside <main>. row-end-1 puts it in its own grid row above the first screen
// (see src/app/(site)/layout.tsx). The header is relative: on narrow screens (below 1024 px) the open menu
// is a panel across the whole width right under it, with the language switcher and e-mail at the bottom.
// From 1024 px: one row. The logo and the switcher take equal flexible columns (flex-1) around the
// menu, so the menu is centred whenever there is room, and gap-6 keeps them apart when there is not.
export function NavSection() {
  return (
    <header
      id="nav"
      className="relative z-30 col-start-1 row-end-1"
      // Its own layer in the page transition, so it does not fade (globals.css).
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="flex items-center justify-between gap-6 py-4 md:py-6">
          <div className="flex lg:flex-1">
            <Link
              href="/"
              className="relative z-30 origin-left rounded-control text-lead font-semibold text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink motion-safe:transition-transform motion-safe:hover:scale-105"
            >
              .perekos <span className="tracking-logo">T.</span>
            </Link>
          </div>
          <Navigation
            items={menu}
            label="Main"
            menuLabel="Menu"
            closeLabel="Close"
            footer={
              <>
                <LanguageSwitcher languages={languages} defaultValue="en" />
                <a
                  href="mailto:perekos98@gmail.com"
                  className="rounded-control py-3 text-caption text-ink-muted underline underline-offset-4 outline-offset-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
                >
                  perekos98@gmail.com
                </a>
              </>
            }
          />
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <LanguageSwitcher languages={languages} defaultValue="en" />
          </div>
        </div>
      </div>
    </header>
  );
}
