"use client";

import { file } from "@/content/content";
import { useFrames } from "@/lib/frames";

/** Draft, in review, ready for dev, shipped. It moves on as the visitor reads the frame. */
export function FrameStatus({ id }: { id: string }) {
  const { current, stages } = useFrames();
  const stage = stages[id] ?? 0;
  return (
    <span className="status" data-stage={stage} data-current={current === id || undefined} aria-hidden="true">
      <span className="status-dot" />
      {file.statuses[stage]}
    </span>
  );
}
