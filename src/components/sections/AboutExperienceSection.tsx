import { RevealLine } from "@/components/sections/RevealLine";
import { RiseWords } from "@/components/sections/RiseWords";

const steps = [
  {
    label: "Where I started",
    title: "Visual merchandising",
    text: "Before design.",
    line: "border-line",
    dot: "bg-line",
    labelColor: "text-ink-subtle",
    textColor: "text-ink-subtle",
    place: "lg:col-start-1 lg:row-start-3",
    riser: "lg:hidden",
  },
  {
    label: "Where I learned",
    title: "Design courses",
    text: "Study projects for web and mobile.",
    line: "border-accent-medium",
    dot: "bg-accent-medium",
    labelColor: "text-accent",
    textColor: "text-ink",
    place: "lg:col-start-2 lg:row-start-2",
    riser: "lg:origin-bottom",
  },
  {
    label: "UI/UX and Web Designer",
    title: "Design agency",
    text: "Websites, redesigns and interface improvements, plus banners and social media posts.",
    line: "border-accent",
    dot: "bg-accent",
    labelColor: "text-accent",
    textColor: "text-ink",
    place: "lg:col-start-3 lg:row-start-1",
    riser: "lg:origin-bottom",
  },
];

// A thin line with dots.
// - 375, 768: steps one under another along a vertical line;
// - 1024+: straight stairs going up from left to right. Each step has its own column and row; its
//   top border is the tread, and the left border of steps 2 and 3 is the riser down to the
//   previous tread. The heading takes no row of its own: it sits on the left, the middle of its
//   letters level with the highest tread (step 3).
export function AboutExperienceSection() {
  return (
    <section id="about-experience" aria-labelledby="about-experience-heading" className="mt-section-compact">
      <div className="relative mx-auto flex w-full max-w-page flex-col gap-8 px-4 md:px-8">
        <h2
          id="about-experience-heading"
          aria-label="EXPERIENCE"
          data-reveal="title"
          className="text-title font-normal text-ink lg:absolute lg:top-0 lg:-translate-y-1/2"
        >
          <RiseWords scroll text="EXPERIENCE" />
        </h2>

        <ol className="grid grid-cols-1 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.title}
              className={`relative flex flex-col gap-2 pb-8 pl-6 last:pb-0 lg:pb-8 lg:pr-6 lg:pt-6 lg:last:pb-8 ${step.place}`}
            >
              <RevealLine vertical className={`left-0 border-l ${step.line} ${step.riser}`} />
              <RevealLine className={`top-0 hidden border-t lg:block ${step.line}`} />
              <span
                aria-hidden="true"
                data-reveal="fade"
                className={`absolute left-0 top-2 size-3 -translate-x-1/2 rounded-control lg:top-0 lg:-translate-y-1/2 ${step.dot}`}
              />
              <p data-reveal="block" className={`text-caption ${step.labelColor}`}>{step.label}</p>
              <h3 data-reveal="block" className={`text-lead font-semibold ${step.textColor}`}>{step.title}</h3>
              <p data-reveal="block" className={`text-body ${step.textColor}`}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
