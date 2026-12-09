"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 80;
const ERASE_MS = 30;
const HOLD_MS = 2500;
const PAUSE_MS = 400;

const cursor = (
  <span className="ml-2 inline-block h-6 w-0.5 bg-accent align-middle motion-safe:animate-blink" />
);

// Types the text letter by letter, holds it, erases it quickly and starts again. Decoration only:
// a screen reader gets the full sentence once from the sr-only copy, the animated one is hidden.
// An invisible full copy in the same grid cell keeps the size constant while typing. The server
// renders the full text, and with reduced motion it stays like that.
export function TypingQuestion({ text }: { text: string }) {
  const [length, setLength] = useState(text.length);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const step = (next: number, erasing: boolean) => {
      setLength(next);
      if (!erasing && next === text.length) {
        timer = window.setTimeout(step, HOLD_MS, next - 1, true);
      } else if (erasing && next === 0) {
        timer = window.setTimeout(step, PAUSE_MS, 1, false);
      } else {
        timer = window.setTimeout(step, erasing ? ERASE_MS : TYPE_MS, next + (erasing ? -1 : 1), erasing);
      }
    };

    const restart = () => {
      window.clearTimeout(timer);
      if (reducedMotion.matches) {
        timer = window.setTimeout(setLength, 0, text.length);
      } else {
        timer = window.setTimeout(step, 0, 0, false);
      }
    };

    restart();
    reducedMotion.addEventListener("change", restart);
    return () => {
      window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", restart);
    };
  }, [text]);

  return (
    <p className="text-body">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="grid whitespace-pre-wrap">
        <span className="invisible col-start-1 row-start-1">
          {text}
          {cursor}
        </span>
        <span className="col-start-1 row-start-1">
          {text.slice(0, length)}
          {cursor}
        </span>
      </span>
    </p>
  );
}
