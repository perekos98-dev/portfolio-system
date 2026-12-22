// Splits a text into letters that rise from below one by one (animate-rise; with reduced motion
// they fade in).
// The delay of a letter is delay + (offset + its index) * step ms, so several rows can share one count.
// Put it inside a row that clips (overflow-hidden) and is aria-hidden; the h1 carries aria-label.
export function RiseLetters({
  text,
  step,
  offset = 0,
  delay = 0,
  scroll = false,
}: {
  text: string;
  step: number;
  offset?: number;
  delay?: number;
  /** No CSS animation: the letters are moved on scroll by ScrollReveal. */
  scroll?: boolean;
}) {
  return (
    <>
      {Array.from(text).map((letter, index) => (
        <span
          key={index}
          data-letter={scroll ? "" : undefined}
          className={scroll ? "inline-block" : "inline-block animate-rise"}
          style={scroll ? undefined : { animationDelay: `${delay + (offset + index) * step}ms` }}
        >
          {letter}
        </span>
      ))}
    </>
  );
}
