"use client";

import { useEffect, useRef } from "react";

/** A silent clip laid over its own still. It loads and plays only while on screen, and never with reduced motion. */
export function LoopVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) video.play().catch(() => {}); // the still stays if the browser says no
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} src={src} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />;
}
