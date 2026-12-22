"use client";

import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// Reveals on scroll everything marked with data-reveal inside it, each element once:
// - title: the letters ([data-letter], see RiseWords scroll) rise from below, as in the h1;
// - block: fades in and moves up;   fade: fades in only;
// - card: a case card, as block, but slower and in its own queue with a longer interval; unlike
//   the rest it appears again on every opening of the page;
// - line, line-y: a line is drawn (its transform-origin says from which end);
// - photo: the picture is revealed from top to bottom (see RevealPhoto).
// With reduced motion nothing moves: the same elements only fade in, in the same order.
// Only what is still below the screen is hidden, so nothing visible ever blinks, and without
// JavaScript everything is simply there.

const STAGGER = 0.1; // seconds between elements that enter together
const MAX_DELAY = 0.8;
const CARD_STAGGER = 0.25; // seconds between case cards, also when they enter the screen apart
const SHORT_TITLE = 8; // letters; short titles rise with the step of "CONTACT.", long ones of /about

type Motion = { targets: Element[]; hide: () => void; play: (delay: number) => void };

function tween(targets: gsap.TweenTarget, from: gsap.TweenVars) {
  return {
    hide: () => void gsap.set(targets, from),
    play: (to: gsap.TweenVars) =>
      void gsap.to(targets, { clearProps: "transform,opacity", ...to }),
  };
}

// Reduced motion: opacity only. A title keeps its letter by letter order.
function fadeOf(element: HTMLElement): Motion {
  const letters = element.dataset.reveal === "title" ? [...element.querySelectorAll("[data-letter]")] : [];
  const targets = letters.length > 0 ? letters : [element];
  const stagger = letters.length <= SHORT_TITLE ? 0.06 : 0.035;
  const t = tween(targets, { opacity: 0 });
  return {
    targets,
    hide: t.hide,
    play: (delay) => t.play({ opacity: 1, duration: 0.7, ease: "cssEaseOut", stagger, delay }),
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
    case "card": {
      const t = tween(element, { opacity: 0, y: 16 });
      return {
        targets: [element],
        hide: t.hide,
        play: (delay) => t.play({ opacity: 1, y: 0, duration: 0.8, ease: "cardEase", delay }),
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

      // Both conditions, so the setup runs for everyone and again when the setting changes.
      const conditions = {
        move: "(prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
      };

      mm.add(conditions, (context) => {
        const reduce = context.conditions!.reduce;
        const done = (element: HTMLElement) => (element.dataset.revealed = "");
        // Elements by trigger: a vertical line has no height before it is drawn, so its parent
        // tells when it is on the screen.
        const waiting = new Map<Element, { element: HTMLElement; motion: Motion }[]>();
        const touched: Element[] = [];
        // Cards: forgotten on leaving the page (which may stay mounted), so they appear again.
        const cards: HTMLElement[] = [];
        // Boxes whose CSS entrance is switched off, as the card is revealed on scroll instead.
        const muted: HTMLElement[] = [];

        // When the next card may start (gsap.ticker.time).
        let nextCard = 0;

        context.add("play", (triggers: Element[]) => {
          let order = 0;
          triggers
            .flatMap((trigger) => waiting.get(trigger) ?? [])
            .forEach(({ element, motion }) => {
              done(element);
              // Already above the screen (a jump down the page): no place in the queue.
              const passed = element.getBoundingClientRect().bottom < 0;
              if (passed) return motion.play(0);
              if (element.dataset.reveal !== "card")
                return motion.play(Math.min(order++ * STAGGER, MAX_DELAY));

              const now = gsap.ticker.time;
              const delay = Math.max(nextCard - now, 0);
              nextCard = now + delay + CARD_STAGGER;
              motion.play(delay);
            });
        });

        context.add("setup", () => {
          root.current?.querySelectorAll<HTMLElement>('[data-reveal="card"]').forEach((card) => {
            cards.push(card);
          });
          root.current
            ?.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")
            .forEach((element) => {
              const trigger =
                element.dataset.reveal === "line-y" ? element.parentElement! : element;
              // Visible already (the first screen, or a restored scroll position): leave it.
              if (trigger.getBoundingClientRect().top < window.innerHeight) return done(element);

              const motion = reduce ? fadeOf(element) : motionOf(element);
              motion.hide();
              if (element.dataset.reveal === "card") {
                const box = element.firstElementChild as HTMLElement;
                box.style.animationName = "none";
                muted.push(box);
              }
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
          if (touched.length > 0) gsap.set(touched, { clearProps: "transform,opacity" });
          muted.forEach((box) => (box.style.animationName = ""));
          cards.forEach((card) => delete card.dataset.revealed);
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
