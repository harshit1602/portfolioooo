"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const TURN = 30; // degrees a photo is turned at the edge of the screen
const FULL_TURN_WIDTH = 570; // wider photos turn less, or their ends would swing into your face
const GAP = 16; // px between photos; matches .photo in globals.css
const LIFT = 70; // px the photo under the pointer comes forward
const TILT = 7; // degrees it leans with the pointer

type Card = { el: HTMLElement; centre: number; width: number; held: number };

/**
 * Bends the photo loop into a curved wall around the visitor. The photos are joined edge to edge like a folding
 * screen: flat in the middle, then turning and coming closer towards the edges. The one under the pointer swings round to face you and leans with the pointer. The sliding
 * itself stays in CSS, so without this (or with reduced motion) the strip is simply flat.
 */
export function CurvedLoop({ label, seconds, children }: { label: string; seconds: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loop = ref.current;
    const track = loop?.firstElementChild as HTMLElement | null;
    if (!loop || !track || prefersReducedMotion()) return;

    let cards: Card[] = [];
    let screen = 0;
    let run = 0;
    let frame = 0;
    let under: Element | null = null;
    const pointer = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };

    const measure = () => {
      screen = loop.clientWidth;
      run = track.scrollWidth / 2;
      cards = Array.from(track.children, (child, i) => {
        const el = child as HTMLElement;
        return { el, centre: el.offsetLeft + el.offsetWidth / 2, width: el.offsetWidth, held: cards[i]?.held ?? 0 };
      });
    };

    const draw = () => {
      const slid = (track.getAnimations()[0]?.effect?.getComputedTiming().progress ?? 0) * run;
      lean.x += (pointer.x - lean.x) * 0.12;
      lean.y += (pointer.y - lean.y) * 0.12;

      const middle = slid + screen / 2;
      const angle = ({ centre, width }: Card) => {
        const side = Math.max(-1.2, Math.min(1.2, (centre - middle) / (screen / 2)));
        return side * TURN * Math.min(1, FULL_TURN_WIDTH / width) * (Math.PI / 180);
      };
      /** `x` and `z` are where the middle of the photo ends up, measured from the middle of the screen */
      const place = (card: Card, x: number, z: number, a: number) => {
        card.held += ((card.el === under ? 1 : 0) - card.held) * 0.1;
        const free = 1 - card.held;
        const turn = ((-a * 180) / Math.PI) * free + lean.x * TILT * card.held;
        card.el.style.transform = `translate3d(${(x - (card.centre - middle)).toFixed(1)}px, 0, ${(z + LIFT * card.held).toFixed(1)}px) rotateY(${turn.toFixed(2)}deg) rotateX(${(-lean.y * TILT * card.held).toFixed(2)}deg)`;
        card.el.style.setProperty("--shade", (Math.min(1, Math.abs(a) / 0.52) * 0.45 * free).toFixed(3));
      };

      /* Start from the photo in the middle, then join the others on, one side at a time */
      const first = cards.findIndex(({ centre, width }) => middle <= centre + (width + GAP) / 2);
      for (const step of [1, -1]) {
        let x = 0;
        let z = 0;
        for (let i = first; cards[i]; i += step) {
          const card = cards[i]!;
          const a = angle(card);
          const half = (card.width + GAP) / 2;
          /* The middle photo hangs from the screen's centre line, the rest from the edge before them */
          const reach = i === first ? card.centre - middle : half * step;
          x += reach * Math.cos(a);
          z += reach * Math.sin(a);
          if (i !== first || step === 1) place(card, x, z, a);
          x += half * step * Math.cos(a);
          z += half * step * Math.sin(a);
          if (Math.abs(x) > screen) break;
        }
      }
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      under = (e.target as Element).closest(".photo");
      const box = under?.getBoundingClientRect();
      if (!box) return;
      pointer.x = ((e.clientX - box.left) / box.width) * 2 - 1;
      pointer.y = ((e.clientY - box.top) / box.height) * 2 - 1;
    };
    const onLeave = () => {
      under = null;
    };

    const resize = new ResizeObserver(measure);
    const onScreen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) frame = requestAnimationFrame(draw);
    });
    resize.observe(loop);
    resize.observe(track);
    onScreen.observe(loop);
    loop.addEventListener("pointermove", onMove);
    loop.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      loop.removeEventListener("pointermove", onMove);
      loop.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="loop" role="region" aria-label={label} tabIndex={0} style={{ "--loop-time": `${seconds}s` } as CSSProperties}>
      <ul className="loop-track">{children}</ul>
    </div>
  );
}
