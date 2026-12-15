"use client";

import { useEffect } from "react";
import { closing } from "@/content/content";
import { loadMotion, PLAY_ONCE, prefersReducedMotion } from "@/lib/motion";

/** The closing headline wipes up from its baseline as it enters. */
export function ClosingMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    loadMotion().then(({ gsap }) => {
      const title = document.querySelector<HTMLElement>(`#${closing.id} .closing-title`);
      if (cancelled || !title) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          title,
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 -10% 0)",
            y: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: title, start: "top 85%", toggleActions: PLAY_ONCE },
          },
        );
      });
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return null;
}
