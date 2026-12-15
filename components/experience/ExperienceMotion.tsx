"use client";

import { useEffect } from "react";
import { loadMotion, prefersReducedMotion } from "@/lib/motion";

const READ_LINE = "top 62%";

/**
 * The markup shows every stop lit and the line drawn. Once GSAP is in, the timeline is armed:
 * the line scrubs with the scroll and each stop lights when it crosses the reading line.
 */
export function ExperienceMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    loadMotion().then(({ gsap, ScrollTrigger }) => {
      const list = document.getElementById("timeline");
      if (cancelled || !list) return;
      const nodes = Array.from(list.querySelectorAll<HTMLElement>(".tl-node"));

      const ctx = gsap.context(() => {
        list.classList.add("armed");
        gsap.fromTo(
          ".tl-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: list, start: READ_LINE, end: "bottom 62%", scrub: true },
          },
        );
        nodes.forEach((node) => {
          ScrollTrigger.create({
            trigger: node,
            start: READ_LINE,
            onEnter: () => node.classList.add("lit"),
            onLeaveBack: () => node.classList.remove("lit"),
          });
        });
      }, list);

      revert = () => {
        ctx.revert();
        list.classList.remove("armed");
        nodes.forEach((n) => n.classList.remove("lit"));
      };
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return null;
}
