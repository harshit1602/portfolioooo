/* GSAP and Lenis wait for the visitor's first scroll, pointer move, touch or key press, so they never
   compete with the first paint. Everything visible before that is plain CSS. */

type Motion = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

const EVENTS = ["pointermove", "pointerdown", "wheel", "touchstart", "keydown", "scroll"] as const;

let interacted: Promise<void> | null = null;
let loading: Promise<Motion> | null = null;

export function whenInteractive(): Promise<void> {
  interacted ??= new Promise((resolve) => {
    const go = () => {
      EVENTS.forEach((e) => window.removeEventListener(e, go));
      resolve();
    };
    EVENTS.forEach((e) => window.addEventListener(e, go, { passive: true }));
  });
  return interacted;
}

export function loadMotion(): Promise<Motion> {
  loading ??= whenInteractive()
    .then(() => Promise.all([import("gsap"), import("gsap/ScrollTrigger")]))
    .then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    });
  return loading;
}

/* Plays an entrance once and leaves it played. Used instead of ScrollTrigger's `once`, which kills the
   trigger during a refresh: when motion loads with the page already scrolled past several of them, the
   triggers vanish mid refresh and ScrollTrigger throws. */
export const PLAY_ONCE = "play none none none";

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function hasFinePointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
