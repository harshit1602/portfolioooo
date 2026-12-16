"use client";

import { useEffect, useRef, useState } from "react";
import { cases } from "@/content/content";
import { useInView } from "@/lib/useInView";
import { Rich } from "@/components/ui/Rich";

const { frame, screenshots } = cases.quibble.platform;
const TICK = 700;
/* Workflow blocks in the order they appear: start, step, a branch of two, end. */
const BLOCKS = 5;
const SIDEBAR = [70, 52, 64, 46, 58];

function Block({ on, wide = false }: { on: boolean; wide?: boolean }) {
  return (
    <span className={`pf-block ${wide ? "w-3/4" : "w-full"}`} data-on={on || undefined}>
      <span className="pf-dot" />
      <span className="flex flex-1 flex-col gap-1.5">
        <span className="pf-bar w-4/5" />
        <span className="pf-bar w-1/2 opacity-60" />
      </span>
    </span>
  );
}

/**
 * A wireframe of an agent builder: the workflow assembles block by block while the sidebar
 * follows along. Unlabelled on purpose, until the real screenshots are cleared for use.
 */
export function AgentPlatform() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const [step, setStep] = useState(BLOCKS);

  useEffect(() => {
    if (!inView) return;
    setStep(0);
    /* Three extra ticks hold the finished workflow before it rebuilds. */
    const id = window.setInterval(() => setStep((s) => (s >= BLOCKS + 3 ? 0 : s + 1)), TICK);
    return () => window.clearInterval(id);
  }, [inView]);

  const on = (i: number) => i < step;
  const active = Math.min(step, SIDEBAR.length - 1);

  return (
    <figure ref={ref} className="vis on-paper relative flex min-h-[320px] flex-col overflow-hidden p-0">
      <figcaption className="label flex items-center gap-3 border-b border-line px-4 py-3 text-mute">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 border border-line" />
          <span className="size-2 border border-line" />
          <span className="size-2 border border-line" />
        </span>
        <span className="flex-1 truncate">{frame.label}</span>
      </figcaption>

      <div className="relative grid flex-1 grid-cols-[30%_1fr]" aria-hidden="true">
        <div className="flex flex-col gap-3 border-r border-line p-4">
          <span className="label mb-2 text-fg">{frame.name}</span>
          {SIDEBAR.map((w, i) => (
            <span key={i} className="pf-nav" data-on={i === active || undefined} style={{ width: `${w}%` }} />
          ))}
        </div>

        <div className="flex flex-col items-center justify-center px-5 pt-6 pb-14">
          <Block on={on(0)} wide />
          <span className="pf-link" data-on={on(1) || undefined} />
          <Block on={on(1)} wide />
          <span className="pf-link" data-on={on(2) || undefined} />
          <span className="pf-fork w-1/2" data-on={on(2) || undefined} />
          <span className="grid w-full grid-cols-2 gap-3">
            <Block on={on(2)} />
            <Block on={on(3)} />
          </span>
          <span className="pf-fork pf-join w-1/2" data-on={on(4) || undefined} />
          <span className="pf-link" data-on={on(4) || undefined} />
          <Block on={on(4)} wide />
        </div>
      </div>

      <p className="absolute right-4 bottom-4 bg-bg px-2 py-1 text-mute">
        <Rich text={screenshots} />
      </p>
    </figure>
  );
}
