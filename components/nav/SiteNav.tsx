import { cases, closing, experience, hero, proof, site, writing } from "@/content/content";
import { IdeaTrigger } from "@/components/idea/IdeaTrigger";
import { LensToggle } from "./LensToggle";

const navLinks = [
  { id: proof.id, label: proof.heading },
  { id: cases.id, label: cases.heading },
  { id: experience.id, label: experience.heading },
  { id: writing.id, label: "Writing" },
  { id: closing.id, label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      {/* Full width with 100px sides from 1280px up (the page margin below that, where 100px would crowd
          the links). Space between: handle on the left, sections in the middle, lens and contact on the right. */}
      <div className="flex h-[var(--nav-h)] items-center justify-between gap-2 px-[var(--margin)] sm:gap-6 xl:px-[100px]">
        <a
          href={`#${hero.id}`}
          aria-label={`${site.handle}, ${site.name}. Back to top`}
          className="font-display text-base font-bold whitespace-nowrap"
        >
          {site.handle}
        </a>
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.9375rem] whitespace-nowrap xl:gap-7">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-6">
          <LensToggle />
          <IdeaTrigger className="btn btn-primary btn-sm nav-cta" data-magnetic="">
            {hero.primaryCta}
          </IdeaTrigger>
        </div>
      </div>
    </header>
  );
}
