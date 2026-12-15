"use client";

import { useEffect } from "react";
import { hasFinePointer, loadMotion, prefersReducedMotion } from "@/lib/motion";

/** Length of the headline's CSS intro in globals.css, from its start to the cursor leaving. */
const INTRO_MS = 2900;

/**
 * The intro itself is CSS. This marks it settled (so GSAP can own the letters), replays it on tap,
 * and on desktop loosens the letters near the pointer.
 */
export function HeroMotion() {
  useEffect(() => {
    const title = document.getElementById("hero-title");
    const stage = document.getElementById("hero-stage");
    if (!title || !stage || prefersReducedMotion()) return;

    let cancelled = false;
    const cleanups: Array<() => void> = [];
    let settleTimer = 0;
    cleanups.push(() => window.clearTimeout(settleTimer));

    /* The intro starts when the boot script lifts hero-wait (the display font is in), so the
       settle timer counts from then. During the cursor build, HeroBuild starts the headline itself
       and says so with a hero:title event. */
    const html = document.documentElement;
    const startSettle = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => title.classList.add("settled"), INTRO_MS);
    };
    if (html.classList.contains("hero-build")) {
      window.addEventListener("hero:title", startSettle, { once: true });
      cleanups.push(() => window.removeEventListener("hero:title", startSettle));
    } else if (html.classList.contains("hero-wait")) {
      const mo = new MutationObserver(() => {
        if (html.classList.contains("hero-wait")) return;
        mo.disconnect();
        startSettle();
      });
      mo.observe(html, { attributes: true, attributeFilter: ["class"] });
      cleanups.push(() => mo.disconnect());
    } else {
      startSettle();
    }

    /* Touch: tapping the headline makes it messy again and snaps it back. */
    const replay = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !title.classList.contains("settled")) return;
      title.classList.remove("settled", "play");
      void title.offsetWidth;
      title.classList.add("play");
      startSettle();
    };
    title.addEventListener("pointerdown", replay);
    cleanups.push(() => title.removeEventListener("pointerdown", replay));

    if (hasFinePointer()) {
      loadMotion().then(({ gsap }) => {
        if (cancelled) return;
        const chars = Array.from(title.querySelectorAll<HTMLElement>(".ch:not(.pill .ch)"));
        const toY = chars.map((c) => gsap.quickTo(c, "y", { duration: 0.5, ease: "power3" }));
        const toR = chars.map((c) => gsap.quickTo(c, "rotation", { duration: 0.5, ease: "power3" }));
        const toW = chars.map((c) => gsap.quickTo(c, "--wd-now", { duration: 0.5, ease: "power3" }));
        const dir = chars.map((c) => (parseFloat(c.style.getPropertyValue("--r")) >= 0 ? 1 : -1));
        const R = 200;
        let rest: { x: number; y: number }[] = [];
        let frame = 0;
        let px = 0;
        let py = 0;

        const measure = () => {
          rest = chars.map((c) => {
            const r = c.getBoundingClientRect();
            return { x: r.left + r.width / 2 + window.scrollX, y: r.top + r.height / 2 + window.scrollY };
          });
        };
        const update = () => {
          frame = 0;
          const lift = parseFloat(getComputedStyle(title).fontSize) * 0.12;
          rest.forEach((p, i) => {
            const f = Math.max(0, 1 - Math.hypot(px - p.x, py - p.y) / R);
            toY[i]!(-f * lift);
            toR[i]!(f * dir[i]! * 12);
            toW[i]!(100 - f * 25);
          });
        };
        const move = (e: PointerEvent) => {
          if (!title.classList.contains("settled")) return;
          px = e.pageX;
          py = e.pageY;
          if (!rest.length) measure();
          frame ||= requestAnimationFrame(update);
        };
        const leave = () => {
          cancelAnimationFrame(frame);
          frame = 0;
          rest = [];
          toY.forEach((t) => t(0));
          toR.forEach((t) => t(0));
          toW.forEach((t) => t(100));
        };
        stage.addEventListener("pointermove", move);
        stage.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          cancelAnimationFrame(frame);
          stage.removeEventListener("pointermove", move);
          stage.removeEventListener("pointerleave", leave);
        });
      });
    }

    return () => {
      cancelled = true;
      cleanups.forEach((f) => f());
    };
  }, []);

  return null;
}
