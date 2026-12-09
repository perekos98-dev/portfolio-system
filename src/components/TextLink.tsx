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
  /** Світлий варіант для смуги `accent`: текст `canvas`, hover `accent-soft`, фокус `canvas`, disabled `accent-soft`. */
  inverse?: boolean;
};

export function TextLink({
  href,
  children,
  external = false,
  disabled = false,
  inverse = false,
}: TextLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-disabled={disabled || undefined}
      onClick={disabled ? (event) => event.preventDefault() : undefined}
      className={`inline-block text-body underline underline-offset-4 outline-offset-2 focus-visible:outline-2 ${
        inverse ? "focus-visible:outline-canvas" : "focus-visible:outline-ink"
      } ${
        disabled
          ? `cursor-not-allowed ${inverse ? "text-accent-soft" : "text-ink-muted"}`
          : inverse
            ? "text-canvas hover:text-accent-soft"
            : "text-ink hover:text-accent"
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
