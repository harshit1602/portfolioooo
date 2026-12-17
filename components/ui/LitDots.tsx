"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer, prefersReducedMotion, whenInteractive } from "@/lib/motion";

/** Distance between the dots of the page background (--dot-gap in globals.css) */
const GAP = 28;
const REACH = 150;
const SIZE = REACH * 2;

/**
 * Lights up the dots of the page background around the pointer. One small canvas behind the content
 * follows the pointer about; the dots it draws sit exactly on the background's own.
 */
export function LitDots() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const main = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !main || !ctx || prefersReducedMotion() || !hasFinePointer()) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = canvas.height = SIZE * ratio;
    canvas.style.width = canvas.style.height = `${SIZE}px`;
    ctx.scale(ratio, ratio);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--signal").trim();

    const mouse = { x: 0, y: 0, on: 0 }; // where the pointer is on the screen
    const light = { x: 0, y: 0, on: 0 }; // where the light is on the page, a little behind it
    let frame = 0;
    let time = 0;

    const draw = (now: number) => {
      const ease = 1 - Math.exp(-Math.min(0.05, (now - time) / 1000 || 0.016) * 12);
      time = now;
      const box = main.getBoundingClientRect();
      const x = mouse.x - box.left;
      const y = mouse.y - box.top;
      if (light.on < 0.01) {
        light.x = x;
        light.y = y;
      }
      light.x += (x - light.x) * ease;
      light.y += (y - light.y) * ease;
      light.on += (mouse.on - light.on) * ease;

      /* Kept inside the page, so it never adds a scrollbar */
      const left = Math.round(Math.max(0, Math.min(box.width - SIZE, light.x - REACH)));
      const top = Math.round(Math.max(0, Math.min(box.height - SIZE, light.y - REACH)));
      canvas.style.transform = `translate(${left}px, ${top}px)`;

      /* The background's dots are counted from the top of the page, not of main */
      const shift = (box.top + window.scrollY) % GAP;
      const first = (from: number) => Math.ceil(from / GAP - 0.5) * GAP + GAP / 2 - from;
      ctx.clearRect(0, 0, SIZE, SIZE);
      for (let dy = first(top + shift); dy < SIZE; dy += GAP) {
        for (let dx = first(left); dx < SIZE; dx += GAP) {
          const near = 1 - Math.hypot(left + dx - light.x, top + dy - light.y) / REACH;
          if (near <= 0) continue;
          ctx.globalAlpha = near * light.on;
          ctx.beginPath();
          ctx.arc(dx, dy, 1 + near * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const moving = Math.abs(mouse.on - light.on) > 0.01 || Math.hypot(x - light.x, y - light.y) > 0.3;
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.on = 1;
      request();
    };
    const leave = () => {
      mouse.on = 0;
      request();
    };
    const scroll = () => {
      if (mouse.on) request();
    };

    let cancelled = false;
    whenInteractive().then(() => {
      if (cancelled) return;
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("scroll", scroll, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} width={0} height={0} className="lit-dots" aria-hidden="true" />;
}
