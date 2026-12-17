"use client";

import { useEffect, useRef } from "react";
import { file } from "@/content/content";
import { CursorTag } from "@/components/file/CursorTag";
import { hasFinePointer, loadMotion, prefersReducedMotion } from "@/lib/motion";

/** Smooth scroll, the visitor's cursor and magnetic buttons. Nothing here runs with reduced motion. */
export function MotionRoot() {
  const cursor = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    const cleanups: Array<() => void> = [];

    loadMotion()
      .then((motion) => Promise.all([motion, import("lenis")]))
      .then(([{ gsap, ScrollTrigger }, { default: Lenis }]) => {
        if (cancelled) return;

        const lenis = new Lenis({
          autoRaf: false,
          anchors: true,
          prevent: (node) => Boolean(node.closest?.("#idea-panel")),
        });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        cleanups.push(() => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        });

        if (!hasFinePointer()) return;

        /* Magnetic buttons */
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
          const toX = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
          const toY = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            toX((e.clientX - (r.left + r.width / 2)) * 0.3);
            toY((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const leave = () => {
            toX(0);
            toY(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });

        /* The visitor's cursor, named "You". Over some links the name says what a click does instead. */
        const c = cursor.current;
        const n = name.current;
        if (!c || !n) return;
        document.documentElement.classList.add("has-cursor");
        const toX = gsap.quickTo(c, "x", { duration: 0.06, ease: "power2" });
        const toY = gsap.quickTo(c, "y", { duration: 0.06, ease: "power2" });
        let current: Element | null = null;

        const move = (e: PointerEvent) => {
          gsap.to(c, { opacity: 1, duration: 0.2, overwrite: "auto" });
          toX(e.clientX);
          toY(e.clientY);
          const target = (e.target as Element).closest?.("a, button, label, [data-cursor]") ?? null;
          if (target === current) return;
          current = target;
          n.textContent = target?.getAttribute("data-cursor") ?? file.you;
        };
        const hide = () => gsap.to(c, { opacity: 0, duration: 0.2 });
        /* An embedded site shows its own cursor */
        const over = (e: PointerEvent) => {
          if (e.target instanceof HTMLIFrameElement) hide();
        };
        window.addEventListener("pointermove", move);
        document.addEventListener("pointerover", over);
        document.addEventListener("pointerleave", hide);
        cleanups.push(() => {
          window.removeEventListener("pointermove", move);
          document.removeEventListener("pointerover", over);
          document.removeEventListener("pointerleave", hide);
          document.documentElement.classList.remove("has-cursor");
        });
      });

    return () => {
      cancelled = true;
      cleanups.forEach((f) => f());
    };
  }, []);

  return (
    <div ref={cursor} className="cursor" aria-hidden="true">
      <CursorTag name={file.you} nameRef={name} />
    </div>
  );
}
