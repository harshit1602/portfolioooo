"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cases } from "@/content/content";
import { useInView } from "@/lib/useInView";

const { canvas } = cases.uniflik;

/* What each step shows, how long it holds (ms), where the designer's cursor goes and the tool in use.
   Positions are on a 40 by 40 board, in ems. Steps build on each other: see globals.css. */
const STEPS = [
  { ms: 500, x: 11, y: 3.4, tool: 1, stage: 0 }, // empty page
  { ms: 1100, x: 29, y: 37.4, tool: 1, stage: 0 }, // drag out a frame
  { ms: 1700, x: 5, y: 4, tool: 2, stage: 0 }, // drop in loose parts
  { ms: 1100, x: 35.5, y: 38.6, tool: 0, stage: 1 }, // select them all
  { ms: 1700, x: 33, y: 24, tool: 0, stage: 1 }, // auto layout snaps them into place
  { ms: 1300, x: 23, y: 34.4, tool: 0, stage: 1 }, // colour
  { ms: 1500, x: 34, y: 33, tool: 0, stage: 2 }, // two more screens
  { ms: 1500, x: 31.5, y: 31, tool: 0, stage: 2 }, // wire them together
  { ms: 3600, x: 12, y: 33.5, tool: 4, stage: 3 }, // the developer joins
] as const;
const LAST = STEPS.length - 1;

/* The parts of the main screen: place in the tidy frame, then how far off they start */
const PARTS = [
  { kind: "title", x: 12.2, y: 5, w: 15.6, h: 2.2, dx: -7.6, dy: 3.4 },
  { kind: "image", x: 12.2, y: 8.2, w: 15.6, h: 9.2, dx: 5.4, dy: -2.6 },
  { kind: "card", x: 12.2, y: 18.4, w: 7.3, h: 7, dx: -6, dy: 4.2 },
  { kind: "card", x: 20.5, y: 18.4, w: 7.3, h: 7, dx: 5.8, dy: -1.8 },
  { kind: "row", x: 12.2, y: 26.4, w: 15.6, h: 4, dx: 4.6, dy: 2 },
  { kind: "button", x: 12.2, y: 32.2, w: 15.6, h: 4, dx: -5.6, dy: 1.2 },
] as const;

const TOOLS = [
  "M3 2l10 5-4.2 1.5L7 13z", // move
  "M5 1v14M11 1v14M1 5h14M1 11h14", // frame
  "M3 3h10v10H3z", // shape
  "M3 4V3h10v1M8 3v10M6 13h4", // text
  "M2 3h12v8H7l-3 3v-3H2z", // comment
];

function Arrow({ name, className, style }: { name: string; className: string; style?: CSSProperties }) {
  return (
    <span className={`fig-cursor ${className}`} style={style}>
      <svg viewBox="0 0 14 16">
        <path d="M1 1l12 6-5.4 1.8L5 14z" />
      </svg>
      <span>{name}</span>
    </span>
  );
}

/**
 * A design file at work: a frame is drawn, loose parts are dropped in, auto layout snaps them into
 * place, colour goes on, the screen becomes a flow, and a developer joins for the handoff. The bar of
 * days fills underneath. The screens are blank on purpose, so they claim nothing about the real product.
 * Plays on a loop while on screen; with reduced motion it shows the finished file.
 */
export function FigmaScene() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, 0.35);
  const started = useRef(false);
  const [step, setStep] = useState(LAST);

  useEffect(() => {
    if (!inView) return;
    if (!started.current) {
      started.current = true;
      setStep(0);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEPS[step]?.ms ?? 1000);
    return () => window.clearTimeout(id);
  }, [inView, step]);

  const now = STEPS[step] ?? STEPS[0];
  /* A flag for everything that has happened so far, which the styles switch on */
  const since = (n: number) => step >= n || undefined;
  const day = Math.round((step / LAST) * canvas.days);

  return (
    <figure ref={ref} className="vis on-paper fig">
      <figcaption className="sr-only">{canvas.label}</figcaption>
      <div className="fig-bar" aria-hidden="true">
        <span className="flex gap-1">
          {TOOLS.map((d, i) => (
            <svg key={d} viewBox="0 0 16 16" className="fig-tool" data-on={i === now.tool || undefined}>
              <path d={d} />
            </svg>
          ))}
        </span>
        <span className="fig-note label">{canvas.label}</span>
        <span className="flex -space-x-1">
          <span className="fig-face">{canvas.you[0]}</span>
          <span className="fig-face fig-face-dev" data-on={since(8)}>
            {canvas.dev[0]}
          </span>
        </span>
      </div>

      <div
        className="fig-body"
        aria-hidden="true"
        data-fresh={step === 0 || undefined}
        data-frame={since(1)}
        data-parts={since(2)}
        data-picked={step === 3 || step === 4 || undefined}
        data-tidy={since(4)}
        data-colour={since(5)}
        data-flow={since(6)}
        data-wired={since(7)}
        data-ready={since(8)}
      >
        <div className="fig-side">
          <p className="fig-head">{canvas.panels.layers}</p>
          <p className="fig-layer" data-shown={since(1)}>
            # {canvas.panels.screen} 1
          </p>
          {canvas.panels.parts.map((name, i) => (
            <p key={i} className="fig-layer fig-child" data-shown={since(2)} style={{ "--i": i } as CSSProperties}>
              {name}
            </p>
          ))}
          {[2, 3].map((n) => (
            <p key={n} className="fig-layer" data-shown={since(6)}>
              # {canvas.panels.screen} {n}
            </p>
          ))}
        </div>

        <div className="fig-canvas">
          <div className="fig-board">
            <div className="fig-world">
              <div className="fig-extra fig-extra-left">
                <i style={{ height: "2.2em", width: "60%" }} />
                <i style={{ height: "4em" }} />
                <i style={{ height: "4em" }} />
                <i style={{ height: "4em" }} />
                <i style={{ height: "7.4em" }} />
                <i className="is-lime mt-auto" style={{ height: "4em" }} />
              </div>
              <div className="fig-extra fig-extra-right">
                <i className="is-lime mx-auto" style={{ height: "8em", width: "8em", borderRadius: "50%", marginTop: "5em" }} />
                <i className="mx-auto" style={{ height: "2.2em", width: "70%" }} />
                <i className="mx-auto" style={{ height: "1.4em", width: "50%" }} />
                <i className="is-ink mt-auto" style={{ height: "4em" }} />
              </div>
              <div className="fig-frame">
                <span className="fig-size">390 × 844</span>
              </div>
              {PARTS.map((p, i) => (
                <span
                  key={i}
                  className={`fig-part is-${p.kind}`}
                  style={
                    {
                      left: `${p.x}em`,
                      top: `${p.y}em`,
                      width: `${p.w}em`,
                      height: `${p.h}em`,
                      "--dx": `${p.dx}em`,
                      "--dy": `${p.dy}em`,
                      "--i": i,
                    } as CSSProperties
                  }
                />
              ))}
              <svg className="fig-wires" viewBox="0 0 400 400">
                <path pathLength={1} d="M58 342C92 342 78 68 108 68" />
                <path pathLength={1} d="M278 342C322 342 306 68 338 68" />
              </svg>
            </div>
            <span className="fig-marquee" data-on={step === 3 || undefined} />
            <span className="fig-keys" data-on={step === 4 || undefined}>
              <kbd>Shift</kbd>
              <kbd>A</kbd>
              {canvas.panels.layout}
            </span>
            <span className="fig-ready">{canvas.ready}</span>
            <Arrow name={canvas.you} className="fig-cursor-you" style={{ left: `${now.x}em`, top: `${now.y}em` }} />
            <Arrow name={canvas.dev} className="fig-cursor-dev" />
          </div>
        </div>

        <div className="fig-side fig-props">
          <p className="fig-head">{canvas.panels.layout}</p>
          <div className="fig-stack" data-on={since(4)}>
            <i />
            <i />
            <i />
          </div>
          <p className="fig-row">
            {canvas.panels.gap} <b>{step >= 4 ? "10" : "–"}</b>
          </p>
          <p className="fig-head mt-4">{canvas.panels.fill}</p>
          <p className="fig-row justify-start">
            <span className="fig-swatch" />
            <b>{step >= 5 ? "C8FF2E" : "D6D1C6"}</b>
          </p>
        </div>
      </div>

      <div className="fig-days">
        <p className="fig-note label" aria-hidden="true">
          {canvas.label}
        </p>
        <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px]" aria-hidden="true">
          {Array.from({ length: canvas.days }, (_, d) => (
            <span key={d} className="fig-day" data-on={d < day || undefined} />
          ))}
        </div>
        <ol className="label mt-3 flex flex-wrap justify-between gap-x-2 gap-y-1 tracking-[0.04em]!">
          {canvas.stages.map((s, i) => (
            <li key={s} className="fig-stage" data-on={i === now.stage || undefined}>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
