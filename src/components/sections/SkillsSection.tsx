import { RevealLine } from "@/components/sections/RevealLine";
import { RevealMark } from "@/components/sections/RevealMark";
import { RiseWords } from "@/components/sections/RiseWords";

const directions = [
  { number: "01", title: "UI/UX Design", text: "Clear flows, wireframes and a UI kit." },
  { number: "02", title: "Web Design", text: "Websites with a strong visual concept." },
  { number: "03", title: "Mobile Design", text: "App screens easy to use every day." },
];

const tools = ["Figma", "Claude", "Claude Code", "ChatGPT", "Midjourney"];

// A band in the accent colour from edge to edge of the screen: <main> is a full-width grid column,
// so the section itself is as wide as the screen and carries the background; the content inside
// is limited to max-w-page.
// Order: caption, manifesto, then the directions and the tools. On narrow screens the directions
// come first (order); from 1024 px the tools take the left third, the directions the right two thirds.
// On the accent background only text-canvas and text-accent-soft are used. accent-soft is for large
// text only (the manifesto words): on accent it is just under AA for small text, so captions stay canvas.
export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mt-section scroll-mt-8 bg-accent text-canvas"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 px-4 py-6 md:px-8 md:py-8">
        <h2
          id="skills-heading"
          aria-label="01 Skills"
          data-reveal="title"
          className="flex items-center gap-2 text-caption uppercase"
        >
          <RevealMark className="border border-canvas px-2">01</RevealMark>
          <RevealMark>—</RevealMark>
          <RiseWords scroll text="Skills" />
        </h2>

        <p data-reveal="block" className="text-lead font-normal uppercase md:text-heading lg:text-justify">
          UI/UX, <span className="text-accent-soft">web</span> and{" "}
          <span className="text-accent-soft">mobile design</span> built in Figma and{" "}
          <span className="text-accent-soft">AI tools</span> to make products that are clear,{" "}
          <span className="text-accent-soft">useful</span> and easy to use.
        </p>

        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-3">
          <ul className="order-1 lg:order-2 lg:col-span-2">
            {directions.map((item) => (
              <li
                key={item.number}
                className="group relative flex flex-col gap-2 py-4 md:grid md:grid-cols-6 md:items-baseline md:gap-4 md:py-6"
              >
                <RevealLine className="top-0 border-t border-canvas" />
                <RevealLine className="bottom-0 hidden border-t border-canvas lg:group-last:block" />
                <span data-reveal="block" className="text-caption md:col-span-1">{item.number}</span>
                <h3 data-reveal="block" className="text-lead font-semibold md:col-span-2">{item.title}</h3>
                <p data-reveal="block" className="text-caption md:col-span-3">{item.text}</p>
              </li>
            ))}
          </ul>

          <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-1 lg:justify-between">
            <p data-reveal="block" className="text-caption md:text-justify md:hyphens-auto">
              Figma for interfaces. Claude, ChatGPT and Midjourney for ideas, texts and visuals.
              Claude Code turns designs into live sites.
            </p>
            <ul aria-label="Tools" className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li
                  key={tool}
                  data-reveal="block"
                  className="rounded-control border border-canvas px-3 py-2 text-caption"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
