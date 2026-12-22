import type { ReactNode } from "react";

// Reveals its content from top to bottom (animate-reveal, motion-safe only). delay is in ms; slow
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
      className={`overflow-hidden ${slow ? "motion-safe:animate-reveal-slow" : "motion-safe:animate-reveal"}`}
      style={style}
    >
      <div
        className={
          slow ? "motion-safe:animate-reveal-content-slow" : "motion-safe:animate-reveal-content"
        }
        style={style}
      >
        {children}
      </div>
    </div>
  );
}
