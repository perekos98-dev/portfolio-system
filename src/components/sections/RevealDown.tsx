import type { ReactNode } from "react";

// Reveals its content from top to bottom (animate-reveal; with reduced motion it fades in). delay is in ms; slow
// takes the longer reveal with a soft stop.
export function RevealDown({
  delay,
  slow = false,
  children,
}: {
  delay: number;
  slow?: boolean;
  children: ReactNode;
}) {
  const style = { animationDelay: `${delay}ms` };

  return (
    <div
      className={`overflow-hidden ${slow ? "animate-reveal-slow" : "animate-reveal"}`}
      style={style}
    >
      <div
        className={
          slow ? "animate-reveal-content-slow" : "animate-reveal-content"
        }
        style={style}
      >
        {children}
      </div>
    </div>
  );
}
