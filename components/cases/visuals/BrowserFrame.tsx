"use client";

import { useRef } from "react";
import { cases, links } from "@/content/content";
import { useInView } from "@/lib/useInView";
import { TodoChip } from "@/components/ui/TodoChip";

const { preview, liveLink } = cases.sitesforux;
const linkLabel = liveLink.slice(1, -1);
/* Varied heights so the placeholder reads as a feed of resources, not a grid of identical cards. */
const tiles = [64, 96, 48, 80, 112, 56, 72, 88];

function PlaceholderPage() {
  return (
    <div className="px-5 py-6">
      <p className="font-display text-2xl font-bold tracking-[-0.02em]">{preview.name}</p>
      <p className="label mt-3 flex flex-wrap gap-x-4 gap-y-1 text-mute">
        {preview.categories.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </p>
      <div className="mt-5 columns-2 gap-3">
        {tiles.map((h, i) => (
          <span key={i} className="mb-3 block border border-line" style={{ height: h }} />
        ))}
      </div>
    </div>
  );
}

/** A browser frame: a live preview once the SitesforUX URL is set, a slowly scrolling placeholder until then. */
export function BrowserFrame() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, 0.3);
  const url = links.sitesforux;

  return (
    <figure ref={ref}>
      <div className="vis overflow-hidden p-0">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2 border border-line" />
            <span className="size-2 border border-line" />
            <span className="size-2 border border-line" />
          </span>
          <span className="label flex-1 truncate border border-line px-3 py-1.5 text-mute">
            {url ? url.replace(/^https?:\/\//, "") : preview.name.toLowerCase()}
          </span>
        </div>
        {url ? (
          <iframe
            src={url}
            title={`${preview.name} live preview`}
            loading="lazy"
            className="h-[340px] w-full bg-paper"
          />
        ) : (
          <div className="browser-view relative h-[300px] overflow-hidden lg:h-[340px]" data-run={inView || undefined}>
            <div className="browser-page" aria-hidden="true">
              <PlaceholderPage />
              <PlaceholderPage />
            </div>
            <span className="absolute right-4 bottom-4 bg-bg px-2 py-1 text-mute">
              <TodoChip>{preview.placeholder}</TodoChip>
            </span>
          </div>
        )}
      </div>
      <figcaption className="mt-4">
        {url ? (
          <a href={url} target="_blank" rel="noreferrer" className="btn btn-line btn-sm" data-cursor="visit">
            {linkLabel}
            <span aria-hidden="true">&nbsp;↗</span>
          </a>
        ) : (
          <TodoChip>{linkLabel}</TodoChip>
        )}
      </figcaption>
    </figure>
  );
}
