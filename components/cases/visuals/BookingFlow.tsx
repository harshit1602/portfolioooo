"use client";

import { useEffect, useRef, useState } from "react";
import { cases } from "@/content/content";
import { useInView } from "@/lib/useInView";

const { steps, label, week } = cases.quibble.hotel.flow;
const DAYS = 7;
const TICK = 900;

/** The booking flow lights up step by step while the week strip fills. Rests on the finished state. */
export function BookingFlow() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const [step, setStep] = useState(steps.length);

  useEffect(() => {
    if (!inView) return;
    setStep(0);
    /* Two extra ticks hold the finished state before the loop restarts. */
    const id = window.setInterval(() => setStep((s) => (s >= steps.length + 2 ? 0 : s + 1)), TICK);
    return () => window.clearInterval(id);
  }, [inView]);

  const shown = Math.min(step, steps.length);
  const daysDone = Math.round((shown / steps.length) * DAYS);

  return (
    <figure ref={ref} className="vis">
      <figcaption className="label text-mute">{label}</figcaption>
      <ol className="mt-5 border-b border-line">
        {steps.map((s, i) => (
          <li key={s} className="flow-step" data-state={i < shown ? "done" : i === shown ? "now" : "next"}>
            <span className="flow-num">
              <span className="flow-fill" aria-hidden="true" />
              <span className="relative">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <span className="font-display text-xl font-semibold tracking-[-0.01em]">{s}</span>
            <span className="flow-bar" aria-hidden="true">
              <span />
            </span>
          </li>
        ))}
      </ol>
      <p className="label mt-6 text-mute">{week}</p>
      <div className="mt-2 grid grid-cols-7 gap-1" aria-hidden="true">
        {Array.from({ length: DAYS }, (_, d) => (
          <span key={d} className="week-cell" data-on={d < daysDone || undefined}>
            <span />
          </span>
        ))}
      </div>
    </figure>
  );
}
