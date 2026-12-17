"use client";

import { useEffect, useState, type RefObject } from "react";

/** Turns true the first time `amount` of the element is on screen, and stays true. */
export function useSeen(ref: RefObject<Element | null>, amount = 0.3) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: amount },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, amount]);

  return seen;
}
