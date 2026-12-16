"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useInView } from "@/lib/useInView";

/** ring: short bursts, like a phone. agent and you: speech. quiet: an open line, waiting. */
export type WaveMode = "ring" | "agent" | "you" | "quiet" | "off";

const LEVEL: Record<WaveMode, number> = { ring: 0.5, agent: 1, you: 0.75, quiet: 0.05, off: 0 };

/**
 * The sound of the call as one line: flat when nobody speaks, waving when someone does. While the agent
 * talks it follows the real volume of the clip. Lime for the agent, paper for the visitor. It only runs
 * while on screen, and with reduced motion it is one still drawing.
 */
export function VoiceWave({ mode, analyser }: { mode: WaveMode; analyser: RefObject<AnalyserNode | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const inView = useInView(ref as RefObject<Element | null>, 0.2);
  const current = useRef(mode);

  useEffect(() => {
    current.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const css = getComputedStyle(document.documentElement);
    const lime = css.getPropertyValue("--signal").trim();
    const paper = css.getPropertyValue("--paper").trim();
    const samples = new Float32Array(1024);
    let width = 0;
    let height = 0;
    let level = 0;
    let frame = 0;

    const volume = () => {
      if (!analyser.current) return 0;
      analyser.current.getFloatTimeDomainData(samples);
      return Math.sqrt(samples.reduce((sum, v) => sum + v * v, 0) / samples.length);
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const m = current.current;
      /* Without a clip to follow, speech comes in syllables. A ring is pairs of bursts. */
      const syllables = 0.45 + 0.55 * Math.abs(Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1));
      const heard = m === "agent" ? volume() : 0;
      const speech = heard > 0.001 ? Math.min(1, heard * 5) : syllables;
      const ring = t % 2 < 0.35 || (t % 2 > 0.5 && t % 2 < 0.85) ? 1 : 0;
      const beat = m === "ring" ? ring : m === "quiet" ? 1 : speech;
      level += (LEVEL[m] * beat - level) * 0.22;
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      for (let x = 0; x <= width; x += 3) {
        const p = x / width;
        const edge = Math.sin(p * Math.PI) ** 1.5;
        const wave =
          0.55 * Math.sin(p * 34 - t * 9) + 0.3 * Math.sin(p * 61 + t * 13) + 0.15 * Math.sin(p * 97 - t * 21);
        ctx.lineTo(x, height / 2 + wave * edge * level * (height / 2 - 3));
      }
      ctx.lineWidth = 3;
      ctx.lineJoin = "round";
      ctx.strokeStyle = m === "you" ? paper : lime;
      ctx.stroke();
    };

    const fit = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!inView) {
        level = 0.5;
        draw(800);
      }
    };
    const observer = new ResizeObserver(fit);
    observer.observe(canvas);

    if (inView) {
      const loop = (now: number) => {
        draw(now);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [inView, analyser]);

  return <canvas ref={ref} className="call-wave" aria-hidden="true" />;
}
