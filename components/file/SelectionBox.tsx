"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer } from "@/lib/motion";

const SELECTABLE = ".flow, .note, .post-card, .vis, .toy";

/** The box a design tool draws around whatever is under the pointer, with its size below. One box serves the whole page. */
export function SelectionBox() {
  const ref = useRef<HTMLDivElement>(null);
  const size = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = ref.current;
    const page = box?.parentElement;
    if (!box || !page || !hasFinePointer()) return;
    let target: HTMLElement | null = null;
    let frame = 0;

    const draw = () => {
      frame = 0;
      box.toggleAttribute("data-on", Boolean(target));
      if (!target) return;
      const r = target.getBoundingClientRect();
      const p = page.getBoundingClientRect();
      /* A tilted note: its own size, turned with it around the same middle */
      const { rotate } = getComputedStyle(target);
      const tilted = rotate !== "none" && rotate !== "0deg";
      const width = tilted ? target.offsetWidth : r.width;
      const height = tilted ? target.offsetHeight : r.height;
      const x = r.left - p.left + (r.width - width) / 2;
      const y = r.top - p.top + (r.height - height) / 2;
      box.style.translate = `${x}px ${y}px`;
      box.style.rotate = rotate;
      box.style.width = `${width}px`;
      box.style.height = `${height}px`;
      if (size.current) size.current.textContent = `${Math.round(width)} × ${Math.round(height)}`;
    };
    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const over = (e: PointerEvent) => {
      if (e.buttons) return;
      const next = (e.target as Element).closest<HTMLElement>(SELECTABLE);
      if (next === target) return;
      target = next;
      request();
    };
    const leave = () => {
      target = null;
      request();
    };
    /* The page scrolled, or a note is being dragged */
    const follow = () => {
      if (target) request();
    };
    page.addEventListener("pointerover", over);
    page.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", follow, { passive: true });
    page.addEventListener("pointermove", follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      page.removeEventListener("pointerover", over);
      page.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", follow);
      page.removeEventListener("pointermove", follow);
    };
  }, []);

  return (
    <div ref={ref} className="selection" aria-hidden="true">
      <span ref={size} className="selection-size" />
    </div>
  );
}
