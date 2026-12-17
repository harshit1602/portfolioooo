import Image from "next/image";
import { outside } from "@/content/content";
import { outsidePhotos } from "@/lib/outsidePhotos";
import { CurvedLoop } from "./CurvedLoop";
import { LoopVideo } from "./LoopVideo";

const GAP = 16;
const HEIGHT = 310; // large screens; see .photo in globals.css
const SPEED = 45; // px a second
const WIDEST = 2600; // one run of photos has to be at least as wide as the screen

const runWidth = outsidePhotos.reduce((sum, { image }) => sum + (image.width / image.height) * HEIGHT + GAP, 0);
const repeats = Math.max(1, Math.ceil(WIDEST / Math.max(runWidth, 1)));

/**
 * The photos in an endless sideways loop, bent into a curve by CurvedLoop. They share a height and keep their own shape. The
 * run is drawn twice and slides by exactly one run, so the seam never shows. It pauses on hover and focus.
 */
export function PhotoLoop() {
  if (!outsidePhotos.length) return null;
  return (
    <CurvedLoop label={outside.photosLabel} seconds={Math.round((runWidth * repeats) / SPEED)}>
        {Array.from({ length: repeats * 2 }, (_, run) =>
          outsidePhotos.map(({ image, alt, video }) => (
            <li key={`${run}-${image.src}`} className="photo" aria-hidden={run > 0 || undefined}>
              <Image
                src={image}
                alt={run > 0 ? "" : alt}
                sizes={`${Math.round((image.width / image.height) * HEIGHT)}px`}
                placeholder="blur"
                draggable={false}
              />
              {video && <LoopVideo src={video} />}
            </li>
          )),
        )}
    </CurvedLoop>
  );
}
