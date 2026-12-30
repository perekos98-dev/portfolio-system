"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowUpRight } from "@/components/sections/ArrowUpRight";

type TextLinkProps = {
  /** Адреса: сторінка сайту (`/about`), якір (`#about`), `mailto:` або зовнішня адреса. */
  href: string;
  children: ReactNode;
  /** Зовнішнє посилання: нова вкладка, тонка стрілка (`ArrowUpRight`) і підказка для скрінрідера. */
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
  // A page of the site opens without reloading, so the page transition plays.
  const Anchor = href.startsWith("/") && !external && !disabled ? Link : "a";

  return (
    <Anchor
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-disabled={disabled || undefined}
      onClick={disabled ? (event) => event.preventDefault() : undefined}
      className={`text-body underline underline-offset-4 outline-offset-2 focus-visible:outline-2 ${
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
          <ArrowUpRight className="ml-2 size-6 align-text-bottom" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </Anchor>
  );
}
