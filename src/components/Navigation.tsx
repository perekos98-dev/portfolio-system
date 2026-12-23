"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type NavigationItem = {
  /** Текст пункту меню. */
  label: string;
  /** Адреса, куди веде пункт. */
  href: string;
};

type NavigationProps = {
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /** Підпис навігації для скрінрідерів. */
  label?: string;
  /** Назва кнопки (aria-label), коли меню закрите. */
  menuLabel?: string;
  /** Назва кнопки (aria-label), коли меню відкрите. */
  closeLabel?: string;
  /** Вміст внизу відкритого меню (на вузькому екрані): наприклад, перемикач мов і e-mail. */
  footer?: ReactNode;
};

// Narrow screens (below 1024 px): a link is a full-width row with a number on the right.
// From 1024 px: a pill in a row.
const linkBase =
  "flex items-center justify-between rounded-control px-4 py-4 font-sans text-menu outline-offset-2 " +
  "focus-visible:outline-2 focus-visible:outline-ink " +
  "lg:px-4 lg:py-2 lg:text-lead lg:font-normal lg:tracking-normal";

const linkDefault = "text-ink hover:text-accent";
const linkActive = "bg-accent-soft text-accent";

export function Navigation({
  items,
  label = "Main",
  menuLabel = "Menu",
  closeLabel = "Close",
  footer,
}: NavigationProps) {
  const pathname = usePathname();
  // The menu is open only for the route it was opened on: a route change closes it without an effect.
  // The stored route is forgotten too, otherwise going back to it would open the menu again.
  const [openOn, setOpenOn] = useState<string | null>(null);
  if (openOn !== null && openOn !== pathname) setOpenOn(null);
  const open = openOn === pathname;
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the open menu and returns focus to the button.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // While the menu is open the page below does not scroll; the block is lifted on close, route change and Escape.
  // From 1024 px the menu is a row, so growing past that width closes it too.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const onChange = () => wide.matches && setOpenOn(null);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    wide.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previous;
      wide.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <nav aria-label={label} className="font-sans">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? closeLabel : menuLabel}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpenOn(open ? null : pathname)}
        className="relative z-30 flex rounded-control border-2 border-ink-muted p-2 text-ink outline-offset-2 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-ink lg:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {/* Disclosure: closed menu is hidden (not in the tab order); from 1024 px it is always shown. */}
      <div
        id={menuId}
        className={`${open ? "block" : "hidden"} max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:z-20 max-lg:border-b max-lg:border-line max-lg:bg-canvas lg:block`}
      >
        {/* Solid white backdrop over the whole screen (under the logo and the button, above the page). */}
        <div aria-hidden="true" className="fixed inset-0 -z-10 bg-canvas lg:hidden" />
        <div className="mx-auto w-full max-w-page px-4 max-lg:pb-6 md:px-8 lg:max-w-none lg:p-0">
          <ul className="flex flex-col max-lg:divide-y max-lg:divide-line lg:flex-row lg:gap-2">
            {items.map((item, index) => {
              const isActive = item.href === pathname;
              return (
                <li key={item.href} className="max-lg:py-2">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenOn(null)}
                    className={`${linkBase} ${isActive ? linkActive : linkDefault}`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="text-caption font-normal tracking-normal text-ink-muted lg:hidden"
                    >
                      ( {String(index + 1).padStart(2, "0")} )
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {footer && (
            <div className="flex flex-col items-start gap-4 border-t border-line pt-6 lg:hidden">
              {footer}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
