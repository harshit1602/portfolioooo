"use client";

import { useEffect, useRef } from "react";

/**
 * Lets visitors pick up the sticky notes with a mouse or pen. Notes stay inside their own frame, so none
 * gets lost. Touch is left alone: there a drag scrolls the page.
 */
export function NoteDrag() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = ref.current?.parentElement;
    if (!canvas) return;
    let layer = 1;
    let stop: (() => void) | undefined;

    const down = (e: PointerEvent) => {
      const hit = e.target as Element;
      const note = hit.closest<HTMLElement>("[data-drag]");
      const frame = note?.closest(".frame-body");
      if (!note || !frame || e.button !== 0 || e.pointerType === "touch" || hit.closest("a, button")) return;
      e.preventDefault();
      stop?.();

      const [x = 0, y = 0] = (note.style.translate || "0 0").split(" ").map(parseFloat);
      const n = note.getBoundingClientRect();
      const f = frame.getBoundingClientRect();
      const within = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
      const scroll = window.scrollY;
      note.style.zIndex = String(++layer);
      note.toggleAttribute("data-held", true);

      const move = (m: PointerEvent) => {
        const dx = within(m.clientX - e.clientX, f.left - n.left, f.right - n.right);
        const dy = within(m.clientY - e.clientY + window.scrollY - scroll, f.top - n.top, f.bottom - n.bottom);
        note.style.translate = `${x + dx}px ${y + dy}px`;
      };
      stop = () => {
        note.removeAttribute("data-held");
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        stop = undefined;
      };
      const up = () => stop?.();
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };
    canvas.addEventListener("pointerdown", down);
    return () => {
      stop?.();
      canvas.removeEventListener("pointerdown", down);
    };
  }, []);

  return <span ref={ref} hidden />;
}
