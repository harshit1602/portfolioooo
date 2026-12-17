import type { ReactNode } from "react";
import { frameLabel, type ClassNote } from "@/content/content";
import { ClassPin } from "@/components/ui/ClassPin";
import { FrameStatus } from "./FrameStatus";

type Props = {
  id: string;
  titleId: string;
  note?: ClassNote;
  /** Finished work is an ink or paper frame; thinking out loud is a board, see-through and full of notes */
  tone?: "ink" | "paper" | "board";
  /** On wide screens, which side of the canvas a narrower frame sits on */
  place?: "left" | "right";
  /** Large screens: the section is taller than the screen and the frame holds still inside it (.frame-pinned) */
  pinned?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * A section of the page as a frame in a design file: its name and status on top, the marketing class pin
 * at the other end, then the section itself. The frame being read gets an outline and corner handles.
 */
export function Frame({ id, titleId, note, tone = "ink", place, pinned = false, className = "", children }: Props) {
  const { num, name } = frameLabel(id);
  return (
    <section id={id} aria-labelledby={titleId} className={`frame ${pinned ? "frame-pinned" : ""}`} data-place={place}>
      <div className="frame-in">
        <div className="frame-bar">
          <p className="frame-tag label">
            <span>
              <span className="frame-num">{num} /</span> {name}
            </span>
            <FrameStatus id={id} />
          </p>
          {note && <ClassPin note={note} />}
        </div>
        <div className={`frame-body on-${tone} ${className}`}>
          {children}
          <span className="frame-edge" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
