"use client";

import { cases, closing, experience, file, frameLabel, frames, proof, writing } from "@/content/content";
import { FrameStatus } from "@/components/file/FrameStatus";
import { useFrames } from "@/lib/frames";

const LINKS = [proof.id, cases.id, experience.id, writing.id, closing.id];

/** Links to the main sections. Where the layers panel takes over from them, past the hero, the frame being read shows instead. */
export function NavMiddle() {
  const { current } = useFrames();
  const { num, name } = frameLabel(current);
  return (
    <div className="nav-middle" data-past={current !== frames[0]!.id || undefined}>
      <nav aria-label="Sections" className="nav-links">
        <ul className="flex items-center gap-6 text-[0.9375rem] whitespace-nowrap xl:gap-7">
          {LINKS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="link">
                {frameLabel(id).name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="nav-crumb label" aria-hidden="true">
        <span className="text-mute">{file.name} /</span> {num} {name}
        <FrameStatus id={current} />
      </p>
    </div>
  );
}
