"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/Button";

const labels = { idle: "Copy email", copied: "Copied ✓", failed: "Copy failed" } as const;

// Copies the address; for 2 seconds the button shows the result, then goes back. A new click
// restarts the timer. The button is never disabled. The sr-only status repeats the text for
// screen readers.
export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<keyof typeof labels>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: keyof typeof labels = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      next = "failed";
    }
    clearTimeout(timer.current);
    setState(next);
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  return (
    <>
      <div className="w-full *:w-full md:w-auto md:*:w-auto">
        <Button onClick={copy} className="w-full md:w-auto">
          {labels[state]}
        </Button>
      </div>
      <span role="status" className="sr-only">
        {labels[state]}
      </span>
    </>
  );
}
