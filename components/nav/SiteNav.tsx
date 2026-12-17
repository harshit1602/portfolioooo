import { hero, site } from "@/content/content";
import { IdeaTrigger } from "@/components/idea/IdeaTrigger";
import { NavMiddle } from "./NavMiddle";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      {/* Full width with 100px sides from 1280px up (the page margin below that, where 100px would crowd
          the links). Space between: handle on the left, sections in the middle, contact on the right. */}
      <div className="flex h-[var(--nav-h)] items-center justify-between gap-2 px-[var(--margin)] sm:gap-6 xl:px-[100px]">
        <a
          href={`#${hero.id}`}
          aria-label={`${site.handle}, ${site.name}. Back to top`}
          className="font-display text-base font-bold whitespace-nowrap"
        >
          {site.handle}
        </a>
        <NavMiddle />
        <IdeaTrigger className="btn btn-primary btn-sm nav-cta" data-magnetic="">
          {hero.primaryCta}
        </IdeaTrigger>
      </div>
    </header>
  );
}
