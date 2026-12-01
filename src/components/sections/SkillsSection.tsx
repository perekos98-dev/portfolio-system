import { LabelList } from "@/components/LabelList";

const groups = [
  { title: "Tools", items: ["Figma", "AI Tools"] },
  { title: "Focus", items: ["UI/UX Design", "Web Design", "Mobile Design"] },
];

// A thin line at the top of the content box, then the caption, the heading and the groups.
// Narrow screens: everything in one column.
// From 1024 px: a three-column grid. The caption and the heading take the left two thirds, the groups
// the right third. Both columns sit at the bottom of the row (self-end), so the bottom edge of the
// groups lines up with the bottom edge of the heading whichever column is taller.
export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mt-section scroll-mt-8">
      <div className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="flex flex-col gap-8 border-t border-line pt-8 lg:grid lg:grid-cols-3">
          <div className="flex flex-col gap-4 lg:col-span-2 lg:self-end">
            <p className="text-caption uppercase text-ink-muted">01 — Skills</p>
            <h2 id="skills-heading" className="text-heading font-normal text-ink xl:text-display">
              Skills.
              <br />
              Tools. Focus.
            </h2>
          </div>
          <div className="flex flex-col gap-6 lg:self-end">
            {groups.map((group) => (
              <div key={group.title} className="flex flex-col gap-2">
                <h3 className="text-caption uppercase text-ink-muted">{group.title}</h3>
                <LabelList items={group.items} label={group.title} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
