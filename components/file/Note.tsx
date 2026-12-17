import type { CSSProperties, ReactNode } from "react";
import { file } from "@/content/content";

export type NoteColor = "butter" | "peach" | "lime" | "white";

type Props = { color: NoteColor; turn?: number; fixed?: boolean; signed?: boolean; className?: string; children: ReactNode };

/**
 * A sticky note on the board. `turn` tilts it by that many degrees and `signed` puts my name at the foot, as
 * on a shared whiteboard. It can be dragged about (NoteDrag) unless it is `fixed` to something else.
 */
export function Note({ color, turn = 0, fixed = false, signed = false, className = "", children }: Props) {
  const drag = fixed ? {} : { "data-drag": "", "data-cursor": "drag" };
  return (
    <div className={`note ${className}`} data-color={color} style={{ "--turn": `${turn}deg` } as CSSProperties} {...drag}>
      {children}
      {signed && (
        <p className="note-by" aria-hidden="true">
          {file.owner}
        </p>
      )}
    </div>
  );
}
