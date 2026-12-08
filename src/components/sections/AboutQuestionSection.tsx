// A low band in the accent colour from edge to edge: a label and a white pill that looks like a
// search field. The pill is decoration, not an input or a button: no focus, no hover, no pointer;
// its text is ordinary text, so a screen reader reads it. The cursor and the magnifier are hidden
// from it. The cursor does not blink with reduced motion (motion-safe).
// - 375, 768: the label above the pill;
// - 1024+: the label on the left, the pill on the right.
export function AboutQuestionSection() {
  return (
    <section id="about-question" className="mt-section-compact bg-accent text-canvas">
      <div className="mx-auto flex w-full max-w-page flex-col gap-3 px-4 py-6 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <p className="text-caption text-canvas">THE QUESTION I START WITH</p>
        <div className="flex w-full max-w-lead cursor-default items-center justify-between gap-3 rounded-control bg-canvas px-6 py-3 text-ink">
          <p className="flex items-center gap-2 text-body">
            What are you looking for?
            <span aria-hidden="true" className="h-6 w-0.5 bg-accent motion-safe:animate-blink" />
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-6 shrink-0 text-accent"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16.5 16.5 4 4" />
          </svg>
        </div>
      </div>
    </section>
  );
}
