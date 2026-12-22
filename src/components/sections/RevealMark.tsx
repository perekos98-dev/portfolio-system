// A small part of a heading (its number, its dash) that rises together with the letters.
export function RevealMark({ className = "", children }: { className?: string; children: string }) {
  return (
    <span aria-hidden="true" className="clip-rise inline-block">
      <span data-letter className={`inline-block ${className}`}>
        {children}
      </span>
    </span>
  );
}
