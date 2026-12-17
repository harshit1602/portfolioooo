"use client";

import { useRef } from "react";
import { file } from "@/content/content";
import { useSeen } from "@/lib/useSeen";
import { CursorTag } from "./CursorTag";

/** Harshit's cursor: glides in beside something worth a look once it is on screen. */
export function OwnerCursor({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref, 0.5);
  return (
    <span ref={ref} className={`owner-cursor ${className}`} data-seen={seen || undefined} aria-hidden="true">
      <CursorTag name={file.owner} />
    </span>
  );
}
