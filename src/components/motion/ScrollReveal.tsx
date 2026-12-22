"use client";

import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// Reveals on scroll everything marked with data-reveal inside it, each element once:
// - title: the letters ([data-letter], see RiseWords scroll) rise from below, as in the h1;
// - block: fades in and moves up;   fade: fades in only;
// - line, line-y: a line is drawn (its transform-origin says from which end);
// - photo: the picture is revealed from top to bottom (see RevealPhoto).
// Only what is still below the screen is hidden, so nothing visible ever blinks, and without
// JavaScript or with reduced motion everything is simply there.

const STAGGER = 0.1; // seconds between elements that enter together
const MAX_DELAY = 0.8;
const SHORT_TITLE = 8; // letters; short titles rise with the step of "CONTACT.", long ones of /about

type Motion = { targets: Element[]; hide: () => void; play: (delay: number) => void };

function tween(targets: gsap.TweenTarget, from: gsap.TweenVars) {
  return {
    hide: () => void gsap.set(targets, from),
    play: (to: gsap.TweenVars) =>
      void gsap.to(targets, { clearProps: "transform,opacity", ...to }),
  };
}

function motionOf(element: HTMLElement): Motion {
  switch (element.dataset.reveal) {
    case "title": {
      const letters = element.querySelectorAll("[data-letter]");
      const t = tween(letters, { yPercent: 110 });
      const stagger = letters.length <= SHORT_TITLE ? 0.06 : 0.035;
      return {
        targets: [...letters],
        hide: t.hide,
        play: (delay) => t.play({ yPercent: 0, duration: 0.7, ease: "cssEaseOut", stagger, delay }),
      };
    }
    case "line":
    case "line-y": {
      const axis = element.dataset.reveal === "line" ? "scaleX" : "scaleY";
      const t = tween(element, { [axis]: 0 });
      return {
        targets: [element],
        hide: t.hide,
        play: (delay) => t.play({ [axis]: 1, duration: 0.8, ease: "power2.inOut", delay }),
      };
    }
    case "photo": {
      // The box and its content move by the same distance in opposite directions.
      const box = element.firstElementChild as HTMLElement;
      const outer = tween(box, { yPercent: -100 });
      const inner = tween(box.firstElementChild, { yPercent: 100 });
      return {
        targets: [box, box.firstElementChild!],
        hide: () => {
          outer.hide();
          inner.hide();
        },
        play: (delay) => {
          const to = { yPercent: 0, duration: 0.8, ease: "power2.out", delay };
          outer.play(to);
          inner.play(to);
        },
      };
    }
    case "fade": {
      const t = tween(element, { opacity: 0 });
      return {
        targets: [element],
        hide: t.hide,
        play: (delay) => t.play({ opacity: 1, duration: 0.7, delay }),
      };
    }
    default: {
      const t = tween(element, { opacity: 0, y: 32 });
      return {
        targets: [element],
        hide: t.hide,
        play: (delay) => t.play({ opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay }),
      };
    }
  }
}

export function ScrollReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  // The footer's copy stays mounted between pages, so it starts again on every address.
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", (context) => {
        const done = (element: HTMLElement) => (element.dataset.revealed = "");
        // Elements by trigger: a vertical line has no height before it is drawn, so its parent
        // tells when it is on the screen.
        const waiting = new Map<Element, { element: HTMLElement; motion: Motion }[]>();
        const touched: Element[] = [];

        context.add("play", (triggers: Element[]) => {
          let order = 0;
          triggers
            .flatMap((trigger) => waiting.get(trigger) ?? [])
            .forEach(({ element, motion }) => {
              done(element);
              // Already above the screen (a jump down the page): no place in the queue.
              const passed = element.getBoundingClientRect().bottom < 0;
              motion.play(passed ? 0 : Math.min(order++ * STAGGER, MAX_DELAY));
            });
        });

        context.add("setup", () => {
          root.current
            ?.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")
            .forEach((element) => {
              const trigger =
                element.dataset.reveal === "line-y" ? element.parentElement! : element;
              // Visible already (the first screen, or a restored scroll position): leave it.
              if (trigger.getBoundingClientRect().top < window.innerHeight) return done(element);

              const motion = motionOf(element);
              motion.hide();
              touched.push(...motion.targets);
              waiting.set(trigger, [...(waiting.get(trigger) ?? []), { element, motion }]);
            });

          if (waiting.size > 0) {
            ScrollTrigger.batch([...waiting.keys()], {
              start: "clamp(top 90%)",
              once: true,
              onEnter: (triggers) => context.play(triggers),
            });
          }
          ScrollTrigger.refresh();
        });

        // Two frames later the router has set the scroll position of the page.
        let frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => context.setup());
        });

        // The page may change its height (a sent form, a late picture): measure again.
        let timer = 0;
        const observer = new ResizeObserver(() => {
          window.clearTimeout(timer);
          timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
        });
        observer.observe(document.body);

        return () => {
          cancelAnimationFrame(frame);
          window.clearTimeout(timer);
          observer.disconnect();
          // Reverting staggered tweens can leave letters in their hidden state, so the inline
          // styles are removed once more, after the context has reverted everything.
          gsap.set(touched, { clearProps: "transform,opacity" });
        };
      });
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
