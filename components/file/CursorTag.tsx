import type { Ref } from "react";

/** A named cursor, like everyone else's in a shared design file. */
export function CursorTag({ name, nameRef }: { name: string; nameRef?: Ref<HTMLSpanElement> }) {
  return (
    <>
      <svg viewBox="0 0 16 20" className="cursor-arrow" aria-hidden="true">
        <path d="M1 1v15l4.2-4.2 3.2 6.7 2.8-1.4-3.1-6.5H14z" />
      </svg>
      <span ref={nameRef} className="cursor-name">
        {name}
      </span>
    </>
  );
}
