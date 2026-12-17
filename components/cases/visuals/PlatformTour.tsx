"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { cases } from "@/content/content";
import { useInView } from "@/lib/useInView";

const { tour } = cases.quibble.platform;

/**
 * The real platform, one screen at a time. Each shows whole, then the camera moves in on the part that
 * matters (`focus`), and the tour goes on by itself. Pointing at it holds the screen; picking a step ends
 * the autoplay. With reduced motion it sits still on the close-up and the steps do the work.
 */
export function PlatformTour() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const held = useRef(false);
  const due = useRef(false);

  const next = () => {
    due.current = false;
    setAt((i) => (i + 1) % tour.screens.length);
  };

  return (
    <figure ref={ref} className="vis on-paper tour flex flex-col overflow-hidden p-0" data-play={inView || undefined}>
      <div
        className="tour-stage"
        onPointerEnter={(e) => (held.current = e.pointerType === "mouse")}
        onPointerLeave={() => {
          held.current = false;
          if (due.current) next();
        }}
      >
        {tour.screens.map(({ src, width, height, alt, focus }, i) => (
          <Image
            key={src}
            src={src}
            width={width}
            height={height}
            alt={i === at ? alt : ""}
            aria-hidden={i !== at}
            sizes="(min-width: 1024px) 1600px, 260vw"
            className="tour-screen"
            data-on={i === at || undefined}
            style={{ "--x": focus.x, "--y": focus.y, "--zoom": 1 / focus.width } as CSSProperties}
            onAnimationEnd={() => {
              if (!auto) return;
              if (held.current) due.current = true;
              else next();
            }}
          />
        ))}
      </div>
      <figcaption className="sr-only">{tour.label}</figcaption>
      <div className="tour-steps" role="group" aria-label={tour.label}>
        {tour.screens.map(({ step }, i) => (
          <button
            key={step}
            type="button"
            aria-pressed={i === at}
            onClick={() => {
              setAuto(false);
              setAt(i);
            }}
          >
            {step}
          </button>
        ))}
      </div>
    </figure>
  );
}
