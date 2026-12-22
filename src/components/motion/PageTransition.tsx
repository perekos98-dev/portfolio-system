import { ViewTransition, type ReactNode } from "react";

// Crossfade between pages: the old page fades out while the new one fades in (styles in
// globals.css). It must be the outermost element of a page, not of the layout: a layout stays
// mounted, so nothing would enter or leave. Updates inside a page (a sent form) are not animated.
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
