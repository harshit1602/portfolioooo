import type { CSSProperties } from "react";
import { cases, hero } from "@/content/content";
import { IdeaTrigger } from "@/components/idea/IdeaTrigger";
import { LensTag } from "@/components/ui/LensTag";
import { HeroTitle } from "./HeroTitle";
import { HeroPhoto } from "./HeroPhoto";
import { HeroMotion } from "./HeroMotion";
import { HeroBuild } from "./HeroBuild";
import { Marquee } from "./Marquee";

/**
 * The first screen, on paper: the name set huge across the middle behind the portrait, the headline
 * bottom left, the buttons stacked bottom right. On narrower screens the same pieces stack: name,
 * portrait, intro, buttons. HeroBuild plays the intro: agent cursors build it piece by piece.
 */
export function Hero() {
  return (
    <section id={hero.id} aria-labelledby="hero-title" className="overflow-hidden">
      <div id="hero-stage" className="on-paper hero-stage">
        <p className="hero-name" aria-hidden="true">
          {Array.from(hero.name).map((ch, i) => (
            <span key={i} className="hero-name-ch" style={{ "--c": i } as CSSProperties}>
              {ch}
            </span>
          ))}
        </p>

        <HeroPhoto />

        <div className="hero-copy">
          <LensTag tag={hero.lens} className="mb-6 max-w-[28rem]" />
          <p className="font-display text-lg font-semibold">{hero.greeting}</p>
          <HeroTitle className="mt-3 text-[clamp(2.25rem,2.6vw,2.375rem)] leading-[1] tracking-[-0.03em]" />
          <p className="mt-5 max-w-[32em] text-[0.9375rem] leading-[1.55] text-fg/80">{hero.sub}</p>
        </div>

        <div className="hero-actions">
          <IdeaTrigger className="btn btn-primary" data-magnetic="">
            {hero.primaryCta}
          </IdeaTrigger>
          <a href={`#${cases.id}`} className="btn btn-line" data-cursor="view">
            {hero.secondaryCta}
          </a>
        </div>
      </div>

      <Marquee items={hero.marquee} />
      <HeroMotion />
      <HeroBuild />
    </section>
  );
}
