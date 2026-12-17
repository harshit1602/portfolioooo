"use client";

import { useEffect } from "react";
import { loadMotion, prefersReducedMotion } from "@/lib/motion";
import { DOT_PATH } from "./mapPath";

/** Drags the dot, and my cursor with it, along its curve while the map scrolls into view. */
export function PositioningMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    loadMotion().then(({ gsap }) => {
      const dot = document.getElementById("map-dot");
      const plot = document.getElementById("map-plot");
      const cursor = document.getElementById("map-cursor");
      if (cancelled || !dot || !plot || !cursor) return;
      const { from, via, to } = DOT_PATH;
      const at = (p: number, i: 0 | 1) => (1 - p) ** 2 * from[i] + 2 * (1 - p) * p * via[i] + p ** 2 * to[i];
      const state = { p: 0 };
      const place = () => {
        const [x, y] = [at(state.p, 0), at(state.p, 1)];
        dot.setAttribute("transform", `translate(${x} ${y})`);
        cursor.style.left = `${x}%`;
        cursor.style.top = `${y}%`;
      };

      const tween = gsap.fromTo(
        state,
        { p: 0 },
        {
          p: 1,
          ease: "power1.inOut",
          onUpdate: place,
          scrollTrigger: { trigger: plot, start: "top 80%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      revert = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        state.p = 1;
        place();
      };
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return null;
}
