import type { CSSProperties } from "react";
import Image from "next/image";
import { hero, site } from "@/content/content";
import { TodoChip } from "@/components/ui/TodoChip";

/* Where each cursor tag floats, as a share of the portrait's width and height: x and y on large
   screens, mx and my on smaller ones. Negative or over 100 puts it beside the portrait. */
const SPOTS = [
  { x: -40, y: 20, mx: -14, my: 18, tone: "signal" },
  { x: 82, y: 4, mx: 78, my: 6, tone: "paper" },
  { x: 90, y: 46, mx: 82, my: 50, tone: "rust" },
  { x: 6, y: 62, mx: -12, my: 62, tone: "line" },
] as const;

/* The owner's own cursor, with the handle: it opens the file during the build and stays */
const OWNER = { x: -14, y: 44, mx: -10, my: 40 };

const openTo = hero.status.find((s) => s.label === "Open to");

/**
 * The portrait in front of the big name, with cursor tags floating around it and the status pill
 * at its foot. A normal photo fades into the page at its edges; a cut-out PNG (photo.cutout) does not.
 * Hovering the portrait fades to the second photo.
 * During the intro the pill counts the build's agents and layers (HeroBuild fills it in).
 */
export function HeroPhoto() {
  const { src, hoverSrc, alt, cutout, placeholder } = hero.photo;

  return (
    <div className="hero-figure">
      {src ? (
        <figure className={`hero-photo ${cutout ? "" : "hero-photo-fade"}`}>
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1200px) 36vw, 75vw"
            className={`object-bottom ${cutout ? "object-contain" : "object-cover"}`}
          />
          {hoverSrc && (
            <span className="hero-photo-alt">
              <Image src={hoverSrc} alt="" fill sizes="(min-width: 1200px) 50vw, 100vw" className="object-contain object-bottom" />
            </span>
          )}
        </figure>
      ) : (
        <figure className="hero-photo grid place-items-center border border-dashed border-mute text-mute">
          <TodoChip>{placeholder}</TodoChip>
        </figure>
      )}

      <ul aria-hidden="true">
        <li
          className="hero-cursor hero-owner"
          data-tone="owner"
          style={
            {
              "--x": `${OWNER.x}%`,
              "--y": `${OWNER.y}%`,
              "--mx": `${OWNER.mx}%`,
              "--my": `${OWNER.my}%`,
              "--i": hero.cursors.length,
            } as CSSProperties
          }
        >
          <span className="hero-cursor-float">
            <svg viewBox="0 0 16 20" className="hero-cursor-arrow">
              <path d="M1 1v15l4.2-4.2 3.2 6.7 2.8-1.4-3.1-6.5H14z" />
            </svg>
            <span className="hero-cursor-label">@{site.handle}</span>
          </span>
        </li>
        {hero.cursors.map((label, i) => {
          const spot = SPOTS[i % SPOTS.length]!;
          const style = {
            "--x": `${spot.x}%`,
            "--y": `${spot.y}%`,
            "--mx": `${spot.mx}%`,
            "--my": `${spot.my}%`,
            "--i": i,
          } as CSSProperties;
          return (
            <li key={label} className="hero-cursor" data-tone={spot.tone} style={style}>
              <span className="hero-cursor-float">
                <svg viewBox="0 0 16 20" className="hero-cursor-arrow">
                  <path d="M1 1v15l4.2-4.2 3.2 6.7 2.8-1.4-3.1-6.5H14z" />
                </svg>
                <span className="hero-cursor-label">{label}</span>
              </span>
            </li>
          );
        })}
      </ul>

      {openTo && (
        <p className="hero-status label">
          <span className="hero-status-dot" aria-hidden="true" />
          <span className="hero-status-text">
            <span className="hero-status-final">
              {openTo.label}: {openTo.text}
            </span>
            <span className="hero-status-live" aria-hidden="true">
              {hero.build.joining}
            </span>
          </span>
          <span className="hero-status-bar" aria-hidden="true" />
        </p>
      )}
    </div>
  );
}
