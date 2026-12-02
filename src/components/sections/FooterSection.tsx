import { LabelList } from "@/components/LabelList";
import { TextLink } from "@/components/TextLink";

const navigate = [
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const groupTitle = "text-caption font-normal uppercase text-ink-muted";

// The footer: labels from the first screen, a line, then the logo and year on the left and two
// link groups on the right (docs/homepage.md).
// - 375: one column: labels, logo, groups, Back to top;
// - 768+: logo on the left, groups side by side, pushed to the right edge of the content.
export function FooterSection() {
  return (
    <footer id="footer" className="mt-section">
      <div className="mx-auto w-full max-w-page px-4 md:px-8">
        <LabelList items={["WEBSITES", "WEB SERVICES", "MOBILE APPS"]} label="What I design" />
        <div className="mt-6 flex flex-col gap-8 border-t border-line py-6 md:mt-8 md:flex-row md:justify-between md:py-8">
          <div className="flex flex-col gap-2">
            <a
              href="#top"
              className="self-start rounded-control text-lead font-semibold text-ink outline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-ink"
            >
              .perekos T.
            </a>
            <p className="text-caption text-ink-muted">© 2026 Taisiia Perekos</p>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <div className="flex flex-col gap-3">
              <h2 className={groupTitle}>Navigate</h2>
              <nav aria-label="Footer">
                <ul className="flex flex-col gap-3">
                  {navigate.map((item) => (
                    <li key={item.href}>
                      <TextLink href={item.href}>{item.label}</TextLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className={groupTitle}>Contact</h2>
              <ul className="flex flex-col gap-3">
                <li>
                  <TextLink href="mailto:perekos98@gmail.com">Email</TextLink>
                </li>
                <li>
                  <TextLink href="https://www.behance.net/81eaad19" external>
                    Behance
                  </TextLink>
                </li>
                <li>
                  <TextLink href="https://www.linkedin.com/in/taya-perekos/" external>
                    LinkedIn
                  </TextLink>
                </li>
              </ul>
            </div>

            <div className="md:self-end">
              <TextLink href="#top">Back to top ↑</TextLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
