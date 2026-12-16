"use client";

import { useEffect } from "react";
import { loadMotion, prefersReducedMotion } from "@/lib/motion";

/** The pull quote lights up word by word as it scrolls through the screen. */
export function StoryMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    loadMotion().then(({ gsap }) => {
      const quote = document.getElementById("story-quote");
      if (cancelled || !quote) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          quote.querySelectorAll(".story-word"),
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.5,
            scrollTrigger: { trigger: quote, start: "top 80%", end: "bottom 45%", scrub: 0.4 },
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
