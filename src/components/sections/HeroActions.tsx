"use client";

import { Button } from "@/components/Button";

// Button is a real <button>, so the jump to the contact form is done on click.
function goTo(hash: string) {
  window.location.hash = hash;
}

export function HeroActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => goTo("#contact")}>Contact Me</Button>
    </div>
  );
}
