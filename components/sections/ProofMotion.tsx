"use client";

import { useEffect } from "react";
import { proof } from "@/content/content";
import { loadMotion, PLAY_ONCE, prefersReducedMotion } from "@/lib/motion";

/**
 * Large screens: the scroll moves the numbers sideways (the section is tall and its frame sticks, see
 * .frame-pinned in globals.css). All sizes: each number wipes in and counts up from zero as it arrives.
 */
export function ProofMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    loadMotion().then(({ gsap }) => {
      const section = document.getElementById(proof.id);
      const track = section?.querySelector<HTMLElement>(".proof-track");
      const pin = section?.querySelector<HTMLElement>(".frame-in");
      const view = track?.parentElement;
      if (cancelled || !section || !track || !pin || !view) return;
      const rows = section.querySelectorAll<HTMLElement>(".proof-row");

      const countUp = (row: HTMLElement, trigger: ScrollTrigger.Vars) => {
        const figure = row.querySelector<HTMLElement>("[data-count]");
        const line = row.querySelector<HTMLElement>(".proof-line");
        if (!figure || !line) return;
        const final = figure.dataset.count ?? "";
        const target = parseInt(final, 10);
        const suffix = final.replace(/^\d+/, "");
        const counter = { v: 0 };

        /* Fix the width to the final number so counting never reflows the row. */
        figure.style.minWidth = "";
        figure.style.minWidth = `${figure.offsetWidth}px`;

        gsap
          .timeline({ scrollTrigger: { trigger: row, toggleActions: PLAY_ONCE, ...trigger } })
          .fromTo(
            line,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "expo.out" },
          )
          .fromTo(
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
      };

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const sideways = gsap.fromTo(
          track,
          { x: 0 },
          {
            x: () => view.clientWidth - track.scrollWidth,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: () => `top ${parseFloat(getComputedStyle(pin).top) || 0}px`,
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
        /* Numbers already in view before the track moves start with the section */
        const edge = window.innerWidth * 0.82;
        const offset = (row: HTMLElement) => row.getBoundingClientRect().left - track.getBoundingClientRect().left + view.getBoundingClientRect().left;
        rows.forEach((row) =>
          countUp(row, offset(row) < edge ? { trigger: section, start: "top 60%" } : { containerAnimation: sideways, start: "left 82%" }),
        );
      });
      mm.add("(max-width: 1023.98px)", () => rows.forEach((row) => countUp(row, { start: "top 88%" })));
      revert = () => mm.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return null;
}
