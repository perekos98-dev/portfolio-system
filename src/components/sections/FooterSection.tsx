import { RevealLine } from "@/components/sections/RevealLine";
import Link from "next/link";
import { LabelList } from "@/components/LabelList";
import { TextLink } from "@/components/TextLink";

const navigate = [
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const groupTitle = "text-caption font-normal uppercase text-canvas";

// The footer is a band in the accent colour from edge to edge (like Skills; content limited to
// max-w-page). Only text-canvas / text-accent-soft on it. Labels from the first screen, a line, then the logo and year on the left and two
// link groups on the right (docs/layout.md).
// - 375: one column: labels, logo, groups, Back to top;
// Link wrappers are flex so the inline TextLink becomes a flex item (block, line-height tall, over 24 px).
// - 768+: logo on the left, groups side by side, pushed to the right edge of the content.
export function FooterSection() {
  return (
    <footer id="footer" className="mt-section bg-accent text-canvas">
      <div className="mx-auto w-full max-w-page px-4 pt-6 md:px-8">
        <div data-reveal="block">
          <LabelList
            inverse
            items={["WEBSITES", "WEB SERVICES", "MOBILE APPS"]}
            label="What I design"
          />
        </div>
        <div className="relative mt-6 flex flex-col gap-8 py-6 md:mt-8 md:flex-row md:justify-between md:py-8">
          <RevealLine className="top-0 border-t border-canvas" />
          <div data-reveal="block" className="flex flex-col gap-2">
            <Link
              href="/#top"
              className="self-start rounded-control text-lead font-semibold text-canvas outline-offset-2 hover:text-accent-soft focus-visible:outline-2 focus-visible:outline-canvas"
            >
              .perekos T.
            </Link>
            <p className="text-caption text-canvas">© 2026 Taisiia Perekos</p>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <div className="flex flex-col gap-3">
              <h2 data-reveal="block" className={groupTitle}>Navigate</h2>
              <nav aria-label="Footer">
                <ul className="flex flex-col gap-3">
                  {navigate.map((item) => (
                    <li key={item.href} data-reveal="block" className="flex">
                      <TextLink inverse href={item.href}>
                        {item.label}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="flex flex-col gap-3">
              <h2 data-reveal="block" className={groupTitle}>Contact</h2>
              <ul className="flex flex-col gap-3">
                <li data-reveal="block" className="flex">
                  <TextLink inverse href="mailto:perekos98@gmail.com">
                    Email
                  </TextLink>
                </li>
                <li data-reveal="block" className="flex">
                  <TextLink
                    inverse
                    href="https://www.behance.net/81eaad19"
                    external
                  >
                    Behance
                  </TextLink>
                </li>
                <li data-reveal="block" className="flex">
                  <TextLink
                    inverse
                    href="https://www.linkedin.com/in/taya-perekos/"
                    external
                  >
                    LinkedIn
                  </TextLink>
                </li>
              </ul>
            </div>

            <div data-reveal="block" className="flex md:self-end">
              <TextLink inverse href="#top">
                Back to top ↑
              </TextLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
