import { ImageResponse } from "next/og";
import { hero, site } from "@/content/content";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const INK = "#0c0c0d";
const PAPER = "#f3efe6";
const SIGNAL = "#c8ff2e";

/* Satori needs raw TTF, so fetch a subset of exactly the glyphs used. The build still succeeds offline. */
async function loadFont(spec: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${spec}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const { rough, resolved } = hero.headline;
  const byline = `${site.name}, ${site.role.toLowerCase()}`;
  const font = await loadFont("Bricolage+Grotesque:wght@800", rough + resolved + byline);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          color: PAPER,
          padding: "64px 72px",
          fontFamily: "Display",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 0.95, letterSpacing: -3 }}>
          <div>{rough}</div>
          <div style={{ display: "flex", maxWidth: 1050, marginTop: 8 }}>{resolved}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(139,139,133,0.4)", paddingTop: 24 }}>
          <div style={{ fontSize: 32 }}>{byline}</div>
          <div style={{ width: 56, height: 28, borderRadius: 4, background: SIGNAL }} />
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Display", data: font, style: "normal", weight: 800 }] : undefined },
  );
}
