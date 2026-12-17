"use client";

import { useEffect } from "react";
import { cases } from "@/content/content";
import { loadMotion, PLAY_ONCE, prefersReducedMotion } from "@/lib/motion";

const GAP = 24; // canvas above and below a panel; matches .case in globals.css
const LARGE = "(min-width: 1024px)";

/**
 * Large screens: panels stick under the nav and stack, the covered panel scales to 0.94 and fades out.
 * A panel taller than the screen sticks lower, so its last line is reached before the next one covers it.
 * All sizes: titles rise out of a line mask.
 */
export function CaseFilesMotion() {
  useEffect(() => {
    const root = document.getElementById(cases.id);
    if (!root) return;
    const panels = Array.from(root.querySelectorAll<HTMLElement>(".case"));
    const large = window.matchMedia(LARGE);
    const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 56;

    const fit = () => {
      panels.forEach((p) => {
        p.style.top = large.matches ? `${Math.min(navH() + GAP, window.innerHeight - p.offsetHeight - GAP)}px` : "";
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    panels.forEach((p) => ro.observe(p));
    window.addEventListener("resize", fit);

    let cancelled = false;
    let revert: (() => void) | undefined;

    if (!prefersReducedMotion()) {
      loadMotion()
        .then(async (m) => ({ ...m, SplitText: (await import("gsap/SplitText")).SplitText }))
        .then(({ gsap, SplitText }) => {
          if (cancelled) return;
          gsap.registerPlugin(SplitText);

          const mm = gsap.matchMedia();
          const ctx = gsap.context(() => {
            root.querySelectorAll<HTMLElement>(".case-title").forEach((title) => {
              SplitText.create(title, {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                onSplit: (self) =>
                  gsap.from(self.lines, {
                    yPercent: 105,
                    duration: 0.9,
                    ease: "expo.out",
                    stagger: 0.08,
                    scrollTrigger: { trigger: title, start: "top 85%", toggleActions: PLAY_ONCE },
                  }),
              });
            });

            mm.add(LARGE, () => {
              panels.forEach((panel, i) => {
                const next = panels[i + 1];
                if (!next) return;
                gsap
                  .timeline({
                    scrollTrigger: {
                      trigger: next,
                      start: "top bottom",
                      end: () => `top ${next.style.top ? parseFloat(next.style.top) : navH() + GAP}px`,
                      scrub: true,
                      invalidateOnRefresh: true,
                    },
                  })
                  .to(panel.querySelector(".case-inner"), { scale: 0.94, transformOrigin: "50% 0%", ease: "none", duration: 1 }, 0)
                  .to(panel.querySelector(".case-inner"), { opacity: 0, ease: "none", duration: 0.4 }, 0.6);
              });
            });
          }, root);
          revert = () => {
            mm.revert();
            ctx.revert();
          };
        });
    }

    return () => {
      cancelled = true;
      ro.disconnect();
      window.removeEventListener("resize", fit);
      revert?.();
    };
  }, []);

  return null;
}
