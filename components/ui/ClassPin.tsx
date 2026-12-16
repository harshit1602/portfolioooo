"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { classNotes, type ClassNote } from "@/content/content";

/**
 * A comment pin, like one left in a shared design file. It names the marketing class concept its
 * section is built on; a click opens a short note on how. The note floats over the page, so opening
 * it never moves the content. Escape, a click outside or tabbing away closes it.
 */
export function ClassPin({ note }: { note: ClassNote }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div ref={root} className="class-pin no-print">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="class-pin-btn label"
      >
        <span className="class-pin-mark" aria-hidden="true" />
        <span>
          <span className="text-mute">{classNotes.from}: </span>
          <span className="class-pin-name">{note.concept}</span>
        </span>
      </button>
      <div id={id} hidden={!open} className="class-note on-paper">
        <p className="font-display text-2xl leading-tight font-bold">{note.concept}</p>
        <p className="mt-2 text-[0.9375rem] leading-[1.5]">{note.how}</p>
        <Link href="/report" className="link mt-4 inline-block text-[0.9375rem] font-semibold">
          {classNotes.all}
        </Link>
      </div>
    </div>
  );
}
