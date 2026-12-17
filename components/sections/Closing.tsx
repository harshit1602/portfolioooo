import type { Icon } from "@phosphor-icons/react";
/* One file per icon: the full index makes the dev server compile all 1,500 */
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { MediumLogoIcon } from "@phosphor-icons/react/dist/ssr/MediumLogo";
import { closing, hero, links } from "@/content/content";
import { Frame } from "@/components/file/Frame";
import { OwnerCursor } from "@/components/file/OwnerCursor";
import { IdeaTrigger } from "@/components/idea/IdeaTrigger";
import { TodoChip } from "@/components/ui/TodoChip";
import { ClosingMotion } from "./ClosingMotion";

function OutLink({ href, label, icon: Glyph }: { href: string; label: string; icon: Icon }) {
  if (!href) return <TodoChip>{label}</TodoChip>;
  return (
    <a href={href} className="btn btn-line btn-icon" target="_blank" rel="noreferrer" aria-label={label} title={label} data-cursor="visit">
      <Glyph size={24} aria-hidden="true" />
    </a>
  );
}

/** The last ask, set huge, with every way to reach me under it. */
export function Closing() {
  const { buttons } = closing;
  return (
    <Frame id={closing.id} titleId="closing-title" note={closing.note} className="wrap pt-[var(--section)] pb-16 md:pb-24">
      <h2
        id="closing-title"
        className="closing-title font-display text-[clamp(3.5rem,7.2vw,7.25rem)] leading-[0.94] font-extrabold tracking-[-0.045em]"
      >
        {closing.headline}
      </h2>

      <div className="grid-12 mt-12 gap-y-10 md:mt-16">
        <p className="col-span-12 max-w-[32em] text-[clamp(1.125rem,1.5vw,1.3rem)] md:col-span-6">{closing.line}</p>
        <div className="col-span-12 flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end md:self-end">
          <span className="relative">
            <IdeaTrigger data-magnetic="">{hero.primaryCta}</IdeaTrigger>
            <OwnerCursor className="top-[62%] left-[58%]" />
          </span>
          {links.email ? (
            <a href={`mailto:${links.email}`} className="btn btn-line" data-cursor="mail">
              {buttons.email}
            </a>
          ) : (
            <TodoChip>{buttons.email}</TodoChip>
          )}
        </div>
      </div>

      <ul className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-6">
        <li>
          <OutLink href={links.linkedin} label={buttons.linkedin} icon={LinkedinLogoIcon} />
        </li>
        <li>
          <OutLink href={links.medium} label={buttons.medium} icon={MediumLogoIcon} />
        </li>
        <li>
          <a href={links.cv} download className="btn btn-line" data-cursor="save">
            {buttons.cv}
          </a>
        </li>
      </ul>
      <ClosingMotion />
    </Frame>
  );
}
