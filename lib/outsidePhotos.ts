import { existsSync } from "node:fs";
import { join } from "node:path";
import type { StaticImageData } from "next/image";

type Context = { keys(): string[]; (key: string): { default: StaticImageData } };
declare const require: {
  context(dir: string, deep: boolean, match: RegExp): Context;
};

/* Read when the site is built, so a photo only has to be dropped into the folder */
const files = require.context("../public/outside", false, /\.(jpe?g|png|webp|avif)$/i);

/** public/one-piece.jpg (or png, webp, avif) if it is there. Without it the anime tile shows the drawn manga page. */
const onePiece = require.context("../public", false, /one-piece\.(jpe?g|png|webp|avif)$/i);
export const onePiecePhoto: StaticImageData | undefined = onePiece.keys().map((key) => onePiece(key).default)[0];

export type Photo = { image: StaticImageData; alt: string; video?: string };

/** "4-suits.mp4" next to "4-suits.jpg" plays over it */
function clipFor(key: string) {
  const path = `/outside/${key.replace(/^.*\//, "").replace(/\.[^.]+$/, "")}.mp4`;
  return existsSync(join(process.cwd(), "public", path)) ? path : undefined;
}

/**
 * Every photo in public/outside, in file name order. A leading number sets the order and the rest of
 * the name is the description for screen readers: "1-hack-the-league.jpg" reads "hack the league".
 */
export const outsidePhotos: Photo[] = files
  .keys()
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
  .map((key) => ({
    image: files(key).default,
    video: clipFor(key),
    alt: key
      .replace(/^.*\//, "")
      .replace(/\.[^.]+$/, "")
      .replace(/^\d+[-_ ]+/, "")
      .replace(/[-_]+/g, " "),
  }));
