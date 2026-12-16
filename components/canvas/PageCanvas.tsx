"use client";

import { useEffect, useRef } from "react";
import { closing, experience, map, scan, segments, story, value, writing } from "@/content/content";
import { hasFinePointer, prefersReducedMotion, whenInteractive } from "@/lib/motion";
import { buildThread, type ThreadPoint } from "./threadPath";

const GAPS = [writing.id, segments.id, value.id, map.id, scan.id, story.id, closing.id];
/** Distance between the dots of the page background (--dot-gap in globals.css) */
const DOT_GAP = 28;
const REACH = 150;
/** How far down the screen the thread's tip sits while scrolling */
const TIP = 0.72;

/**
 * The page as one canvas, behind the content: the dots of the background light up around the pointer,
 * and the thread (see threadPath.ts) draws itself with the scroll. The canvas is two and a half screens
 * tall and moves in steps, so what it shows is fixed to the page and never lags behind the scroll.
 * With reduced motion the thread is simply there.
 */
export function PageCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const main = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !main || !ctx) return;

    const still = prefersReducedMotion();
    const signal = getComputedStyle(document.documentElement).getPropertyValue("--signal").trim();
    let points: ThreadPoint[] = [];
    let lengths: number[] = [];
    let width = 0;
    let height = 0;
    let top = -1;
    let mainTop = 0;
    let tip = 0; // how far the thread has been drawn, as a length
    let frame = 0;
    let time = 0;
    let started = false;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };

    const measure = () => {
      const box = main.getBoundingClientRect();
      const rect = (el: Element | null) => {
        const r = el?.getBoundingClientRect();
        return r ? { left: r.left, top: r.top - box.top, bottom: r.bottom - box.top, width: r.width } : null;
      };
      mainTop = box.top + window.scrollY;
      width = main.clientWidth;
      const title = rect(document.getElementById("cases-title"));
      const paper = rect(document.getElementById(experience.id));
      const line = rect(document.querySelector(`#${experience.id} .tl-track`));
      const button = rect(document.querySelector(`#${closing.id} .btn-primary`));
      const gaps = GAPS.map((id) => rect(document.getElementById(id))?.top ?? 0);
      points = [];
      lengths = [];
      if (title && paper && line && button) {
        const margin = parseFloat(getComputedStyle(document.getElementById(segments.id) ?? main).paddingLeft);
        const wrap = rect(document.getElementById(segments.id));
        const inset = (wrap?.left ?? 0) + margin / 2;
        points = buildThread({
          width,
          left: inset,
          right: width - inset,
          tangle: { top: title.top + 4, bottom: title.bottom + 34 },
          timeline: { x: line.left + line.width / 2, bottom: paper.bottom },
          gaps,
          end: { x: button.left + button.width / 2, y: button.top - 12 },
        });
        let total = 0;
        lengths = points.map((p, i) => {
          const q = points[i - 1];
          if (q) total += Math.hypot(p.x - q.x, p.y - q.y);
          return total;
        });
      }
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      height = Math.min(Math.round(window.innerHeight * 2.5), main.offsetHeight);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      top = -1;
      request();
    };

    /** The thread's length once every point keyed above this page position is drawn */
    const lengthAt = (key: number) => {
      let lo = 0;
      let hi = points.length - 1;
      if (hi < 1 || key <= (points[0]?.key ?? 0)) return 0;
      if (key >= (points[hi]?.key ?? 0)) return lengths[hi] ?? 0;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if ((points[mid]?.key ?? 0) <= key) lo = mid;
        else hi = mid;
      }
      const a = points[lo];
      const b = points[hi];
      if (!a || !b) return 0;
      const part = b.key > a.key ? (key - a.key) / (b.key - a.key) : 1;
      return (lengths[lo] ?? 0) + part * ((lengths[hi] ?? 0) - (lengths[lo] ?? 0));
    };

    const drawThread = () => {
      const last = points.length - 1;
      ctx.beginPath();
      let pen = false;
      for (let i = 1; i <= last; i++) {
        const a = points[i - 1];
        const b = points[i];
        const from = lengths[i - 1] ?? 0;
        if (!a || !b || from >= tip) break;
        if (Math.max(a.y, b.y) < top - 20 || Math.min(a.y, b.y) > top + height + 20) {
          pen = false;
          continue;
        }
        const size = (lengths[i] ?? 0) - from;
        const part = size > 0 ? Math.min(1, (tip - from) / size) : 1;
        if (!pen) ctx.moveTo(a.x, a.y - top);
        ctx.lineTo(a.x + (b.x - a.x) * part, a.y + (b.y - a.y) * part - top);
        pen = true;
      }
      const end = points[last];
      if (end && tip >= (lengths[last] ?? 0) - 1) {
        ctx.moveTo(end.x - 9, end.y - 10 - top);
        ctx.lineTo(end.x, end.y - top);
        ctx.lineTo(end.x + 9, end.y - 10 - top);
      }
      ctx.lineWidth = width < 768 ? 2.5 : 3.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = signal;
      ctx.stroke();
    };

    const drawDots = () => {
      if (pointer.on < 0.01) return;
      const x0 = pointer.x;
      const y0 = pointer.y;
      ctx.fillStyle = signal;
      const start = (v: number) => Math.ceil((v - REACH) / DOT_GAP - 0.5) * DOT_GAP + DOT_GAP / 2;
      /* The background's dots are counted from the top of the page, not of main */
      const shift = mainTop % DOT_GAP;
      for (let y = start(y0 + shift) - shift; y < y0 + REACH; y += DOT_GAP) {
        for (let x = start(x0); x < x0 + REACH; x += DOT_GAP) {
          const near = 1 - Math.hypot(x - x0, y - y0) / REACH;
          if (near <= 0) continue;
          ctx.globalAlpha = near * pointer.on;
          ctx.beginPath();
          ctx.arc(x, y - top, 1 + near * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const draw = (now: number) => {
      frame = 0;
      const dt = Math.min(0.05, (now - time) / 1000 || 0.016);
      time = now;
      const view = window.scrollY - mainTop;
      const screen = window.innerHeight;

      /* Move the canvas only when the screen is about to leave it */
      const limit = Math.max(0, main.offsetHeight - height);
      if (top < 0 || (view < top && top > 0) || (view + screen > top + height && top < limit)) {
        top = Math.round(Math.max(0, Math.min(limit, view - (height - screen) / 2)));
        canvas.style.transform = `translateY(${top}px)`;
      }

      const atEnd = window.scrollY + screen >= document.documentElement.scrollHeight - 80;
      const goal = still || atEnd ? lengths[lengths.length - 1] ?? 0 : lengthAt(view + screen * TIP);
      tip = still ? goal : Math.max(tip + (goal - tip) * (1 - Math.exp(-dt * 5)), Math.min(goal, lengthAt(view)));
      const ease = 1 - Math.exp(-dt * 12);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      pointer.on += (pointer.ton - pointer.on) * ease;

      ctx.clearRect(0, 0, width, height);
      drawThread();
      drawDots();

      const moving =
        Math.abs(goal - tip) > 0.5 ||
        Math.abs(pointer.ton - pointer.on) > 0.01 ||
        Math.hypot(pointer.tx - pointer.x, pointer.ty - pointer.y) > 0.3;
      if (moving) request();
    };
    const request = () => {
      if (started && !frame) frame = requestAnimationFrame(draw);
    };

    /* Page position of the pointer, kept up to date while the page scrolls under it */
    const at = { x: 0, y: 0 };
    const place = () => {
      pointer.tx = at.x;
      pointer.ty = at.y + window.scrollY - mainTop;
    };
    const move = (e: PointerEvent) => {
      at.x = e.clientX;
      at.y = e.clientY;
      place();
      if (pointer.on < 0.01) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.ton = 1;
      request();
    };
    const leave = () => {
      pointer.ton = 0;
      request();
    };
    const scroll = () => {
      place();
      request();
    };

    let cancelled = false;
    const observer = new ResizeObserver(measure);
    const begin = () => {
      if (cancelled) return;
      started = true;
      observer.observe(main);
      window.addEventListener("scroll", scroll, { passive: true });
      if (!still && hasFinePointer()) {
        window.addEventListener("pointermove", move, { passive: true });
        document.documentElement.addEventListener("pointerleave", leave);
      }
    };
    whenInteractive().then(begin);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className="page-canvas" aria-hidden="true" />;
}
