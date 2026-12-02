"use client";

import type { ReactNode } from "react";

type TextLinkProps = {
  /** Адреса: якір (`#about`), `mailto:` або зовнішня адреса. */
  href: string;
  children: ReactNode;
  /** Зовнішнє посилання: нова вкладка, стрілка ↗ і підказка для скрінрідера. */
  external?: boolean;
  /** Вимкнене: `aria-disabled`, без hover, клік нічого не робить. */
  disabled?: boolean;
};

export function TextLink({ href, children, external = false, disabled = false }: TextLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-disabled={disabled || undefined}
      onClick={disabled ? (event) => event.preventDefault() : undefined}
      className={`text-body underline underline-offset-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink ${
        disabled ? "cursor-not-allowed text-ink-muted" : "text-ink hover:text-accent"
      }`}
    >
      {children}
      {external && (
        <>
          <span aria-hidden="true"> ↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
