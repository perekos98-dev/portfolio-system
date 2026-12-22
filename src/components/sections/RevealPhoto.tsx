import type { ReactNode } from "react";

// A picture revealed from top to bottom on scroll (ScrollReveal). Spans, so it may stand inside a
// paragraph or a link. The outer one stays in place and tells when to start; the two inner ones move.
export function RevealPhoto({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <span data-reveal="photo" className={`block ${className}`}>
      <span className="block h-full overflow-hidden">
        <span className="relative block h-full">{children}</span>
      </span>
    </span>
  );
}
