"use client";

import Image from "next/image";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { HashIcon } from "@phosphor-icons/react/dist/ssr/Hash";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { MediumLogoIcon } from "@phosphor-icons/react/dist/ssr/MediumLogo";
import { NoteIcon } from "@phosphor-icons/react/dist/ssr/Note";
import { RectangleIcon } from "@phosphor-icons/react/dist/ssr/Rectangle";
import { closing, file, frames, hero, links, site } from "@/content/content";
import { useFrames } from "@/lib/frames";

const { email, linkedin, medium } = closing.buttons;
const CONTACT = [
  { href: links.email && `mailto:${links.email}`, label: email, Icon: EnvelopeSimpleIcon },
  { href: links.linkedin, label: linkedin, Icon: LinkedinLogoIcon },
  { href: links.medium, label: medium, Icon: MediumLogoIcon },
].filter((c) => c.href);

const sections = frames.slice(1); // the hero sits above the canvas
const openTo = hero.status[1];

/**
 * The page's outline as a layers panel, floating on the canvas on large screens: whose file it is, every
 * section with how far it has been read, and the ways to reach me. Smaller screens keep the top bar.
 */
export function LayersPanel() {
  const { current, child, stages } = useFrames();
  const shipped = sections.filter((f) => stages[f.id] === 3).length;

  return (
    <nav aria-label={file.layers} className="layers on-paper">
      <a href={`#${hero.id}`} className="layers-file">
        <Image src={hero.photo.src} alt="" width={76} height={108} className="layers-face" />
        <span className="min-w-0">
          <span className="block font-display text-[0.9375rem] leading-tight font-bold">{site.name}</span>
          {openTo && <span className="mt-0.5 block text-[0.6875rem] leading-[1.3] text-balance text-mute">{`${openTo.label} ${openTo.text}`}</span>}
        </span>
      </a>

      <ol className="layers-list">
        {sections.map((frame) => {
          const Icon = frame.board ? NoteIcon : HashIcon;
          const stage = stages[frame.id] ?? 0;
          return (
            <li key={frame.id}>
              <a href={`#${frame.id}`} className="layer" aria-current={current === frame.id || undefined}>
                <Icon size={15} aria-hidden="true" />
                <span className="flex-1 truncate">{frame.name}</span>
                <span className="status" data-stage={stage} title={file.statuses[stage]} aria-hidden="true">
                  <span className="status-dot" />
                </span>
              </a>
              {frame.children && (
                <ol className="layers-children">
                  {frame.children.map((c) => (
                    <li key={c.id}>
                      <a href={`#${c.id}`} className="layer" aria-current={child === c.id || undefined}>
                        <RectangleIcon size={13} aria-hidden="true" />
                        <span className="flex-1 truncate">{c.name}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          );
        })}
      </ol>

      <div className="layers-foot">
        <p className="layers-count" aria-hidden="true">
          {sections.map((f) => (
            <i key={f.id} data-stage={stages[f.id]} />
          ))}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <p className="layers-shipped text-mute" aria-hidden="true">
            {shipped} of {sections.length} {file.shipped}
          </p>
          <ul className="-mr-1.5 flex">
            {CONTACT.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} className="layers-link" aria-label={label} title={label} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
                  <Icon size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
