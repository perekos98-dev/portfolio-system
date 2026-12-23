import { RiseWords } from "@/components/sections/RiseWords";
import { ToolPills } from "@/components/sections/ToolPills";

const tools = ["Figma", "Claude", "Claude Code", "ChatGPT", "Midjourney"];

// A quiet band in the accent colour from edge to edge of the screen: the heading and the tool
// pills, which wrap on narrow screens.
export function AboutToolsSection() {
  return (
    <section
      id="about-tools"
      aria-labelledby="about-tools-heading"
      className="mt-section-compact bg-accent text-canvas"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
        <h2
          id="about-tools-heading"
          aria-label="TOOLS"
          data-reveal="title"
          className="text-title font-normal"
        >
          <RiseWords scroll text="TOOLS" />
        </h2>
        <ToolPills items={tools} label="Tools" />
      </div>
    </section>
  );
}
