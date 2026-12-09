import { Button } from "@/components/Button";

// Real links: the anchors are on the home page (scroll-mt-8 keeps the section off the edge).
export function HeroActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button href="/#about">About Me</Button>
      <Button variant="soft" href="/#contact">
        Contact Me
      </Button>
    </div>
  );
}
