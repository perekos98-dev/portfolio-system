// Splits a text into letters that rise from below one by one (animate-rise, motion-safe only).
// The delay of a letter is (offset + its index) * step ms, so several rows can share one count.
// Put it inside a row that clips (overflow-hidden) and is aria-hidden; the h1 carries aria-label.
export function RiseLetters({
  text,
  step,
  offset = 0,
}: {
  text: string;
  step: number;
  offset?: number;
}) {
  return (
    <>
      {Array.from(text).map((letter, index) => (
        <span
          key={index}
          className="inline-block motion-safe:animate-rise"
          style={{ animationDelay: `${(offset + index) * step}ms` }}
        >
          {letter}
        </span>
      ))}
    </>
  );
}
