"use client";

import { useRef } from "react";
import { idea, links } from "@/content/content";

export const IDEA_PANEL_ID = "idea-panel";

export function IdeaPanel() {
  const panel = useRef<HTMLDivElement>(null);

  /* The form also works without JS, but browsers disagree on how they encode a mailto GET.
     Building the URL here keeps spaces and line breaks intact in the mail client. */
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = new FormData(e.currentTarget).get("body")?.toString() ?? "";
    const url = `mailto:${links.email}?subject=${encodeURIComponent(idea.subject)}&body=${encodeURIComponent(body)}`;
    panel.current?.hidePopover();
    window.location.href = url;
  }

  return (
    <div
      ref={panel}
      id={IDEA_PANEL_ID}
      popover="auto"
      role="dialog"
      aria-labelledby="idea-label"
      className="idea-panel"
    >
      <form
        action={`mailto:${links.email}`}
        method="get"
        onSubmit={onSubmit}
        className="wrap flex h-full flex-col justify-center py-16"
      >
        <input type="hidden" name="subject" value={idea.subject} />
        <label id="idea-label" htmlFor="idea-body" className="label text-mute">
          {idea.label}
        </label>
        <textarea id="idea-body" name="body" required autoFocus rows={5} className="mt-4" />
        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            popoverTarget={IDEA_PANEL_ID}
            popoverTargetAction="hide"
            className="label link min-h-10 text-mute hover:text-paper"
          >
            {idea.close}
          </button>
          <button type="submit" className="btn btn-primary">
            {idea.submit}
          </button>
        </div>
        {links.email === "" && (
          <p className="mt-4 text-sm">
            <span className="todo">email address in content.ts</span>
          </p>
        )}
      </form>
    </div>
  );
}
