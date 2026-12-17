"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cases, links } from "@/content/content";
import { useInView } from "@/lib/useInView";

const { title, preview } = cases.sitesforux;
const url = links.sitesforux;

/**
 * SitesforUX in a browser window, filling the height it is given: a picture of the page that scrolls by itself
 * and opens the site, or, without a picture, the live site. The page keeps scrolling over the live one until
 * the visitor clicks to browse, and takes over again once they leave.
 */
export function BrowserFrame({ className = "" }: { className?: string }) {
  const view = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const inView = useInView(view, 0.1);
  const [browsing, setBrowsing] = useState(false);

  useEffect(() => {
    if (!inView) setBrowsing(false);
  }, [inView]);

  const browse = () => {
    setBrowsing(true);
    frame.current?.focus({ preventScroll: true });
  };

  return (
    <div className={`vis flex flex-col overflow-hidden p-0 ${className}`}>
      <div className="on-paper flex items-center gap-3 py-2 pr-2 pl-4">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 border border-fg" />
          <span className="size-2 border border-fg" />
          <span className="size-2 border border-fg" />
        </span>
        <span className="label flex-1 truncate px-2 text-mute">{url.replace(/^https?:\/\//, "")}</span>
        <a href={url} target="_blank" rel="noreferrer" className="btn btn-line btn-sm" data-cursor="visit">
          {preview.link}
          <span aria-hidden="true">&nbsp;↗</span>
        </a>
      </div>

      <div
        ref={view}
        className="relative h-[440px] md:h-[560px] lg:h-auto lg:min-h-[380px] lg:flex-1"
        onPointerLeave={(e) => e.pointerType === "mouse" && setBrowsing(false)}
      >
        {preview.still ? (
          <a href={url} target="_blank" rel="noreferrer" data-cursor="visit" className="site-still" data-play={inView || undefined}>
            <Image src={preview.still.src} alt={preview.about} width={preview.still.width} height={preview.still.height} sizes="(min-width: 1024px) 1120px, 100vw" />
            <span className="preview-pill">{preview.open}</span>
          </a>
        ) : (
          <>
            {/* Sits behind the site, which covers it once it has loaded */}
            <p className="label absolute inset-0 grid place-items-center text-mute" aria-hidden="true">
              {preview.loading}
            </p>
            <iframe
              ref={frame}
              src={url}
              title={`${title} live preview`}
              loading="lazy"
              tabIndex={browsing ? 0 : -1}
              /* Large screens: drawn at 125% and scaled back, so the site keeps its desktop layout */
              className="absolute inset-0 size-full lg:size-[125%] lg:origin-top-left lg:scale-80"
            />
            {!browsing && (
              <button type="button" onClick={browse} data-cursor="open" className="absolute inset-0">
                <span className="preview-pill">{preview.browse}</span>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
