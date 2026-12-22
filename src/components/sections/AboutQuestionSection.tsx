import { TypingQuestion } from "./TypingQuestion";

// A low band in the accent colour from edge to edge: a label and, right under it, a white pill that
// looks like a search field, both centred at every width. The pill is decoration, not an input or a
// button: no focus, no hover, no pointer. The question is typed over and over (TypingQuestion); the
// magnifier is hidden from screen readers.
export function AboutQuestionSection() {
  return (
    <section id="about-question" className="mt-section-compact bg-accent text-canvas">
      <div className="mx-auto flex w-full max-w-page flex-col items-center gap-2 px-4 py-6 md:px-8">
        <p data-reveal="block" className="text-center text-caption text-canvas">THE QUESTION I START WITH</p>
        <div data-reveal="block" className="flex w-full max-w-lead cursor-default items-center justify-between gap-3 rounded-control bg-canvas px-6 py-3 text-ink">
          <TypingQuestion text="What are you looking for?" />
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
