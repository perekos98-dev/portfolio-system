"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Lets the footer take part in the page transition (globals.css): it fades out with the old page and
// in with the new one, instead of jumping to its new place at once. The name differs on every
// address, so the two footers are never paired: a pair would have to move between the two places.
// Only the name changes, the footer stays mounted and what was revealed on scroll stays revealed.
export function FooterTransition({ children }: { children: ReactNode }) {
  const path = usePathname().replace(/[^a-z0-9]+/gi, "-");

  return <div style={{ viewTransitionName: `site-footer${path}` }}>{children}</div>;
}
