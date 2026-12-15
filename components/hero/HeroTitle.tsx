import type { CSSProperties } from "react";
import { hero } from "@/content/content";

/* Each character carries its own scatter values. They are seeded, so server and client render the same markup. */
function seeded(n: number) {
  let t = (n + 1) * 0x6d2b79f5;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

type Word = { text: string; messy?: boolean; late?: boolean; pill?: boolean };

const MESSY = new Set(["messy", "idea."]);

function words(): Word[][] {
  const rough = hero.headline.rough.split(" ").map((text) => ({ text, messy: MESSY.has(text) }));
  const resolved = hero.headline.resolved.split(" ");
  const lateFrom = resolved.length - 4; // "something you can click." lands last
  const line2 = resolved.map((text, i) => ({ text, late: i >= lateFrom, pill: i === resolved.length - 1 }));
  return [rough, line2];
}

export function HeroTitle({ className = "text-hero" }: { className?: string }) {
  let n = 0;
  const chars = (text: string, late?: boolean) =>
    Array.from(text).map((ch) => {
      const i = n++;
      const style = {
        "--x": `${((seeded(i * 4) - 0.5) * 0.6).toFixed(3)}em`,
        "--y": `${((seeded(i * 4 + 1) - 0.5) * 0.8).toFixed(3)}em`,
        "--r": `${((seeded(i * 4 + 2) - 0.5) * 50).toFixed(2)}deg`,
        "--sx": `${(0.75 + seeded(i * 4 + 3) * 0.4).toFixed(3)}`,
        "--d": `${(i * 0.006 + (late ? 0.18 : 0)).toFixed(3)}s`,
      } as CSSProperties;
      return (
        <span key={i} className="ch" style={style}>
          {ch}
        </span>
      );
    });

  return (
    <h1
      id="hero-title"
      aria-label={`${hero.headline.rough} ${hero.headline.resolved}`}
      className={`hero-title play font-display font-bold ${className}`}
    >
      {words().map((line, li) => (
        <span key={li} aria-hidden="true" className="block">
          {line.map((w, wi) => {
            const space = wi < line.length - 1 ? " " : "";
            if (w.pill) {
              const word = w.text.replace(/[.!?]$/, "");
              const tail = w.text.slice(word.length);
              return (
                <span key={wi} className="w">
                  <span className="pill">
                    <span className="pill-bg" />
                    <span className="pill-ripple" />
                    {chars(word, w.late)}
                    <svg className="hero-arrow" viewBox="0 0 24 30">
                      <path
                        d="M2 2v22l6-6 4.5 9.5 4-2L12 16h8z"
                        fill="#f3efe6"
                        stroke="#0c0c0d"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {chars(tail, w.late)}
                </span>
              );
            }
            return (
              <span key={wi}>
                <span className={w.messy ? "w messy" : "w"}>{chars(w.text, w.late)}</span>
                {space}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
