import { RiseLetters } from "@/components/sections/RiseLetters";

const WORD = "CONTACT";
const STEP_MS = 60;
// The text appears after the letters have started to rise.
const TEXT_DELAY_MS = 400;

// The h1 fills the content width in one line: text-display-fit is sized from the width of the
// nearest container, and the @container box is exactly the content box (max-w-page minus padding).
// The letters rise one by one, the square dot comes last (motion-safe only, so with reduced motion
// the word is simply in place). The letters are aria-hidden and the h1 has an aria-label, so a
// screen reader reads "CONTACT." once. The row clips the letters while they are below it.
export function ContactIntroSection() {
  return (
    <section id="contact-intro" aria-labelledby="contact-intro-heading">
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 pb-8 pt-4 md:px-8 md:pt-8">
        <div className="@container">
          <h1
            id="contact-intro-heading"
            aria-label="CONTACT."
            className="whitespace-nowrap text-display-fit font-bold text-ink"
          >
            <span aria-hidden="true" className="block overflow-hidden">
              <RiseLetters text={WORD} step={STEP_MS} />
              <span
                className="ml-dot-gap inline-block size-dot bg-accent motion-safe:animate-rise"
                style={{ animationDelay: `${WORD.length * STEP_MS}ms` }}
              />
            </span>
          </h1>
        </div>
        <p
          className="mx-auto max-w-content text-justify text-lead uppercase text-last-center text-ink motion-safe:animate-enter"
          style={{ animationDelay: `${TEXT_DELAY_MS}ms` }}
        >
          Tell me about a <span className="text-accent">project</span> or just say{" "}
          <span className="text-accent">hello</span>. Write in whatever way is{" "}
          <span className="text-accent">easiest</span> for you.
        </p>
      </div>
    </section>
  );
}
