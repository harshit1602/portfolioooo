"use client";

import { useEffect } from "react";
import { loadMotion, PLAY_ONCE, prefersReducedMotion } from "@/lib/motion";

/** Each number wipes in and counts up from zero as its row scrolls into view. */
export function ProofMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        document.querySelectorAll<HTMLElement>("#proof .proof-row").forEach((row) => {
          const figure = row.querySelector<HTMLElement>("[data-count]");
          const line = row.querySelector<HTMLElement>("p");
          if (!figure || !line) return;
          const final = figure.dataset.count ?? "";
          const target = parseInt(final, 10);
          const suffix = final.replace(/^\d+/, "");
          const counter = { v: 0 };

          /* Fix the width to the final number so counting never reflows the row. */
          figure.style.display = "inline-block";
          figure.style.minWidth = `${figure.offsetWidth}px`;

          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%", toggleActions: PLAY_ONCE } });
          tl.fromTo(
            line,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "expo.out" },
          ).fromTo(
            counter,
            { v: 0 },
            {
              v: target,
              duration: target > 20 ? 1.4 : 0.9,
              ease: "power3.out",
              onUpdate: () => {
                figure.textContent = `${Math.round(counter.v)}${suffix}`;
              },
            },
            0,
          );
        });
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
