"use client";

import { useEffect, useState } from "react";

export function LensToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(document.documentElement.getAttribute("data-lens") === "on");
  }, []);

  function toggle() {
    const next = !on;
    setOn(next);
    const root = document.documentElement;
    if (next) root.setAttribute("data-lens", "on");
    else root.removeAttribute("data-lens");
    try {
      localStorage.setItem("lens", next ? "on" : "off");
    } catch {
      /* Private mode can block storage; the toggle still works for this visit. */
    }
  }

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={toggle}
      className="group label inline-flex min-h-10 items-center gap-2 whitespace-nowrap"
    >
      <span
        aria-hidden="true"
        className="size-2.5 flex-none border border-fg transition-colors duration-150 group-aria-pressed:border-signal group-aria-pressed:bg-signal"
      />
      <span>
        <span className="hidden sm:inline">Marketing </span>
        <span>lens</span>
      </span>
    </button>
  );
}
