"use client";

import { useRef } from "react";
import { useSeen } from "@/lib/useSeen";

/* Panel shapes run past the top and bottom: wide tiles crop them, like art that bleeds off a page.
   Anything that matters sits between y 75 and y 325. */
const SEA = "M-10-10H272L232 410H-10Z";
const FACE = "M284-10H560L602 410H244Z";
const PUNCH = "M572-10H810V410H614Z";

/** Focus lines: wedges pointing at x y, stopping short of it */
function focus(x: number, y: number, rx: number, ry: number, count: number, bold = 1) {
  return Array.from({ length: count }, (_, i) => {
    const noise = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;
    const angle = ((i + noise * 0.6) / count) * Math.PI * 2;
    const half = (0.006 + noise * 0.02) * bold;
    const near = 1 + noise * 0.4;
    const at = (a: number, w: number, h: number) => `${(x + Math.cos(a) * w).toFixed(1)} ${(y + Math.sin(a) * h).toFixed(1)}`;
    return `M${at(angle, rx * near, ry * near)}L${at(angle - half, 420, 420)}L${at(angle + half, 420, 420)}Z`;
  }).join("");
}
const FACE_LINES = focus(424, 205, 108, 130, 58, 1.9);
const PUNCH_LINES = focus(690, 240, 78, 70, 60);

/** One long row of round-topped waves, repeating every 60 so it can slide by 60 and start again */
const wave = (y: number, x = -60) => `M${x} ${y}${"q15-17 30-6t30 6".repeat(7)}V420H${x}Z`;

function Ship() {
  return (
    <g className="manga-ship">
      <path d="M128 92V226M128 92L128 84" className="line-thick" />
      <path d="M128 84Q144 78 160 85L156 97Q142 91 128 97Z" className="ink" />
      <path d="M66 116Q128 102 190 116Q204 158 190 204Q128 190 66 204Q80 158 66 116Z" className="paper" />
      <path d="M62 116H194" className="line-thick" />
      {/* A straw hat on the sail, where the skull would be */}
      <path d="M94 165Q128 150 162 165Q150 175 128 175T94 165Z" className="straw" />
      <path d="M108 162Q108 134 128 134T148 162Q128 168 108 162Z" className="straw" />
      <path d="M108 154Q128 160 148 154V162Q128 168 108 162Z" className="band" />
      <path d="M44 220L72 226H186L214 206L208 238Q202 272 178 284H84Q52 268 44 220Z" className="paper" />
      <path d="M50 240Q120 250 208 236M60 258Q120 266 200 254" />
      <path d="M72 226V214H92V226M166 226V210H190V224" />
      <circle cx={104} cy={251} r={5} className="ink" />
      <circle cx={130} cy={252} r={5} className="ink" />
      <circle cx={156} cy={250} r={5} className="ink" />
      <circle cx={219} cy={198} r={14} className="paper" />
      <path d="M214 188Q202 186 204 198T216 200Q217 194 211 195" />
      <circle cx={224} cy={196} r={2} className="ink" />
    </g>
  );
}

function Grin() {
  return (
    <g>
      <path d="M392 300V350Q340 356 300 410H560Q520 356 462 350V300Z" className="paper" />
      <path d="M392 348Q330 356 290 412H392L404 372ZM462 348Q530 356 570 412H462L450 372Z" className="band" />
      <path d="M346 178Q326 170 328 196T352 218ZM508 178Q528 170 526 196T502 218Z" className="paper" />
      <path d="M344 130C341 222 350 264 376 290Q402 317 427 317T478 290C504 264 513 222 510 130Z" className="paper" />
      <path d="M336 206L342 120H512L518 206L504 186L502 158L484 176L474 150L456 172L438 148L420 174L402 148L388 174L376 152L362 178L352 160L350 188Z" className="ink" />
      <ellipse cx={395} cy={197} rx={18} ry={20} className="paper" />
      <ellipse cx={459} cy={197} rx={18} ry={20} className="paper" />
      <circle cx={397} cy={198} r={5.5} className="ink" />
      <circle cx={457} cy={198} r={5.5} className="ink" />
      <path d="M456 226H484M465 221V231M475 221V231" />
      <path d="M423 220Q427 225 432 220" />
      <path d="M362 238Q427 258 492 238Q490 298 427 301T362 238Z" className="paper line-thick" />
      <path d="M366 264Q427 284 488 264M383 244L386 288M405 247L407 298M427 249V300M449 247L447 298M471 244L468 288" />
      <path d="M354 242Q358 234 366 231M500 242Q496 234 488 231" />
      <g className="manga-hat">
        <path d="M338 118Q334 8 427 8T516 118Q427 140 338 118Z" className="straw" />
        <path d="M352 60Q427 78 502 60M366 34Q427 48 488 34M392 12Q380 60 378 88M462 12Q474 60 476 88M427 8V92" className="weave" />
        <path d="M337 88Q427 112 517 88L516 122Q427 142 338 122Z" className="band" />
        <path d="M262 158Q300 108 427 108T592 158Q520 136 427 136T262 158Z" className="straw" />
        <path d="M290 142Q340 118 427 118T564 142M330 122L322 136M372 113L368 130M427 109V134M482 113L486 130M524 122L532 136" className="weave" />
      </g>
    </g>
  );
}

function Fist() {
  return (
    <g className="manga-fist">
      <path d="M716 206L812 92V214L752 272Z" className="paper" />
      <path d="M744 214L812 142M752 236L812 182" />
      <g transform="rotate(-10 690 250)">
        <path d="M630 222Q634 198 660 200H724Q752 200 752 228V276Q750 304 722 304H664Q632 304 630 276Z" className="paper line-thick" />
        {[626, 657, 688, 719].map((x, i) => (
          <rect key={x} x={x} y={[212, 205, 206, 213][i]} width={33} height={66} rx={14} className="paper line-thick" />
        ))}
        <path d="M638 226Q643 222 649 226M669 219Q674 215 680 219M700 220Q705 216 711 220M731 227Q736 223 742 227" />
        <path d="M632 284Q630 264 652 264L712 268Q730 272 726 288T706 300L652 302Q634 302 632 284Z" className="paper line-thick" />
        <path d="M708 276Q718 278 716 290" />
      </g>
    </g>
  );
}

/** ドン!!, the sound of every big moment in One Piece, drawn rather than typed so it looks the same everywhere */
const DON =
  "M0 0L24-5L21 102L1 107ZM22 32L66 54L56 78L21 60ZM42 4L54-1L65 21L54 27ZM64-5L76-10L87 12L76 18ZM98 18L110 1L144 27L131 45ZM98 84Q148 72 168 4L194 17Q170 94 106 112ZM204-6L230-11L221 64L208 66ZM206 78L222 75L220 93L207 96ZM240-13L266-18L255 57L243 59ZM240 71L256 68L254 86L241 89Z";

/** A page of manga: the ship, the grin, the punch. The panels land one after another, then the sound effect slams in. */
export function Manga() {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useSeen(ref, 0.6);

  return (
    <svg ref={ref} viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" className="manga" data-seen={seen || undefined} aria-hidden="true">
      <defs>
        <pattern id="tone" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx={4.5} cy={4.5} r={1.9} />
        </pattern>
        <linearGradient id="tone-fade" x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0.1" stopColor="#fff" />
          <stop offset="0.62" stopColor="#000" />
        </linearGradient>
        <mask id="tone-mask">
          <path d="M-10-10H300V410H-10Z" fill="url(#tone-fade)" />
        </mask>
        <clipPath id="sea">
          <path d={SEA} />
        </clipPath>
        <clipPath id="face">
          <path d={FACE} />
        </clipPath>
        <clipPath id="punch">
          <path d={PUNCH} />
        </clipPath>
      </defs>

      <g className="manga-panel">
        <g clipPath="url(#sea)">
          <path d="M-10-10H300V410H-10Z" fill="url(#tone)" mask="url(#tone-mask)" className="tone" />
          <path d="M-12 150Q-8 128 14 132Q22 112 42 122Q60 122 56 142Q68 150 58 158H-12ZM206 112Q212 94 230 100Q244 86 258 100H290V130H212Q200 124 206 112Z" className="paper" />
          <path d={wave(262)} className="paper manga-wave manga-wave-slow" />
          <Ship />
          <path d={wave(284)} className="paper manga-wave" />
          <path d={wave(306, -90)} className="ink manga-wave manga-wave-slow" />
        </g>
        <path d={SEA} className="frame" />
      </g>

      <g className="manga-panel">
        <g clipPath="url(#face)">
          <path d={FACE_LINES} className="ink-flat" />
          <Grin />
        </g>
        <path d={FACE} className="frame" />
      </g>

      <g className="manga-panel">
        <g clipPath="url(#punch)">
          <path d={PUNCH_LINES} className="ink-flat manga-lines" />
        </g>
        <path d={PUNCH} className="frame" />
        <Fist />
      </g>

      <g transform="translate(588 101) rotate(-4) scale(0.72)">
        <path d={DON} className="manga-don" />
      </g>
    </svg>
  );
}
