// A thin line drawn on scroll (ScrollReveal): from left to right, or along its height (vertical).
// className gives the place, the border and its colour; the parent must be relative.
export function RevealLine({ className, vertical }: { className: string; vertical?: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-reveal={vertical ? "line-y" : "line"}
      className={`pointer-events-none absolute ${vertical ? "inset-y-0 origin-top" : "inset-x-0 origin-left"} ${className}`}
    />
  );
}
