"use client";

import { useEffect, useRef, useState } from "react";
import { cases } from "@/content/content";
import { useInView } from "@/lib/useInView";

const { days, beats, label } = cases.uniflik.strip;
/* The first beat is the daily stand-up, marked on every day; the rest are spread in the order the doc gives them. */
const beatDay = beats.map((_, i) => (i === 0 ? 1 : Math.round((i / (beats.length - 1)) * (days - 1)) + 1));

/** About 20 days filling one by one, with the doc's beats switching on as the days reach them. */
export function DayStrip() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const [day, setDay] = useState(days);

  useEffect(() => {
    if (!inView) return;
    setDay(0);
    const id = window.setInterval(() => setDay((d) => (d >= days ? d : d + 1)), 160);
    return () => window.clearInterval(id);
  }, [inView]);

  return (
    <figure ref={ref} className="vis">
      <figcaption className="label text-mute">{label}</figcaption>
      <div className="mt-6 grid h-32 grid-cols-[repeat(20,minmax(0,1fr))] items-end gap-1" aria-hidden="true">
        {Array.from({ length: days }, (_, d) => (
          <span key={d} className="day" data-on={d < day || undefined}>
            <span className="day-standup" />
            <span className="day-fill" />
          </span>
        ))}
      </div>
      <div className="label mt-2 flex justify-between text-mute" aria-hidden="true">
        <span>Day 1</span>
        <span>Day {days}</span>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2">
        {beats.map((b, i) => (
          <li key={b} className="beat" data-on={day >= (beatDay[i] ?? days) || undefined}>
            {b}
          </li>
        ))}
      </ul>
    </figure>
  );
}
