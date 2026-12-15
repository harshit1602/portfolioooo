"use client";

import { useEffect, useState, type RefObject } from "react";

/** True while at least `amount` of the element is on screen. Stays false under reduced motion. */
export function useInView(ref: RefObject<Element | null>, amount = 0.5) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount]);

  return inView;
}
