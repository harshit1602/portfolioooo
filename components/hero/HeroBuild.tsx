"use client";

import { useEffect } from "react";
import { hero, site } from "@/content/content";

declare global {
  interface Window {
    /** The boot script's fallback that lifts hero-build if this component never runs. */
    __heroBuild?: number;
  }
}

type Box = { x: number; y: number; w: number; h: number };
type Pt = [t: number, x: number, y: number];

/* The whole build, in ms. Every time below counts from its start:
     0     agents fly in and huddle in the middle          ("Agents joining…")
     950   eight of them drag guides across the layout     (the pill counts layers)
     1450  four drag labelled frames over name, portrait, intro and buttons
     2250  the name types in under one cursor
     2500  another drags a scan line down the portrait
     2650  the intro and headline land, then the buttons
     3500  the four cursor tags join; guides and frames fade, the agents leave
     4250  the pill settles on "Open to" */
const TOTAL = 4700;
const SETTLE = 4250;
const MOVE = "cubic-bezier(0.45, 0, 0.2, 1)";
const OUT = "cubic-bezier(0.2, 0.7, 0.1, 1)";

/* Cursor colours, [fill, text] */
const COLOURS = [
  ["#c8ff2e", "#0c0c0d"],
  ["#ff5a1f", "#ffffff"],
  ["#0c0c0d", "#f3efe6"],
  ["#f5b700", "#0c0c0d"],
  ["#12a07a", "#ffffff"],
  ["#ff4f9a", "#0c0c0d"],
  ["#2f54eb", "#ffffff"],
  ["#8b8b85", "#ffffff"],
] as const;

const ARROW = '<path d="M1 1v15l4.2-4.2 3.2 6.7 2.8-1.4-3.1-6.5H14z"/>';

/**
 * Plays the hero intro like a shared design file: agent cursors build the section live, then leave.
 * Runs only when the boot script set hero-build (motion allowed), after the fonts are in.
 * Uses the browser's own animation API, so it adds no library.
 */
export function HeroBuild() {
  useEffect(() => {
    const html = document.documentElement;
    const stage = document.getElementById("hero-stage");
    if (!stage || !html.classList.contains("hero-build")) return;
    window.clearTimeout(window.__heroBuild);

    const finish = () => html.classList.remove("hero-build");
    /* Loaded part way down the page: nothing to watch, show the hero as it is */
    if (stage.getBoundingClientRect().bottom < 0) {
      finish();
      return;
    }

    let stop: (() => void) | undefined;
    let mo: MutationObserver | undefined;
    const begin = () => {
      stop = build(stage, finish);
    };
    if (html.classList.contains("hero-wait")) {
      mo = new MutationObserver(() => {
        if (html.classList.contains("hero-wait")) return;
        mo?.disconnect();
        begin();
      });
      mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    } else {
      begin();
    }

    return () => {
      mo?.disconnect();
      stop?.();
    };
  }, []);

  return null;
}

function build(stage: HTMLElement, finish: () => void): () => void {
  const s = stage.getBoundingClientRect();
  const W = s.width;
  const H = s.height;
  /* The part of the stage on screen: cursors work there */
  const vis = Math.max(320, Math.min(H, window.innerHeight - Math.max(0, s.top)));
  const box = (e: Element | null | undefined): Box => {
    if (!e) return { x: 0, y: 0, w: 0, h: 0 };
    const r = e.getBoundingClientRect();
    return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
  };
  const q = <T extends Element = HTMLElement>(sel: string) => stage.querySelector<T>(sel);

  const chars = Array.from(stage.querySelectorAll<HTMLElement>(".hero-name-ch"));
  const name = union(chars.map(box));
  const figure = box(q(".hero-figure"));
  const photo = q(".hero-photo");
  const copyEl = q(".hero-copy");
  const copy = box(copyEl);
  const title = q("#hero-title");
  const titleBox = box(title);
  const sub = box(copyEl?.lastElementChild);
  const actionsEl = q(".hero-actions");
  const actions = box(actionsEl);
  const buttons = Array.from(actionsEl?.children ?? []);
  const tags = Array.from(stage.querySelectorAll(".hero-cursor:not(.hero-owner)"));
  const owner = q(".hero-owner");
  const live = q(".hero-status-live");
  const bar = q(".hero-status-bar");
  const final = q(".hero-status-final");

  const layer = document.createElement("div");
  layer.className = "hero-build-layer";
  layer.setAttribute("aria-hidden", "true");
  stage.append(layer);

  const anims: Animation[] = [];
  const timers: number[] = [];
  const play = (node: Element | null | undefined, kf: Keyframe[], delay: number, duration: number, easing = OUT) => {
    if (!node) return;
    anims.push(node.animate(kf, { delay, duration, easing, fill: "both" }));
  };
  /* A fade out holds nothing before it starts, so an earlier fade in still shows */
  const fadeOut = (node: Element | null | undefined, delay: number, from = 1) => {
    if (!node) return;
    anims.push(node.animate([{ opacity: from }, { opacity: 0 }], { delay, duration: 450, fill: "forwards" }));
  };
  const at = (t: number, fn: () => void) => timers.push(window.setTimeout(fn, t));
  const rise = (node: Element | null | undefined, t: number) =>
    play(node, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], t, 550);
  const add = (className: string, c: string, t: string, css: Partial<CSSStyleDeclaration>) => {
    const node = document.createElement("div");
    node.className = className;
    node.style.setProperty("--c", c);
    node.style.setProperty("--t", t);
    Object.assign(node.style, css);
    layer.append(node);
    return node;
  };

  /* Agents fly in from all sides and huddle in the middle */
  const labels = hero.build.agents;
  const n = labels.length;
  const cx = W / 2;
  const cy = vis * 0.5;
  const far = Math.hypot(W, vis) * 0.6;
  const agents = labels.map((label, i) => {
    const [c, t] = COLOURS[i % COLOURS.length]!;
    const node = document.createElement("div");
    node.className = "agent";
    node.style.setProperty("--c", c);
    node.style.setProperty("--t", t);
    node.innerHTML = `<svg viewBox="0 0 16 20">${ARROW}</svg><span></span>`;
    node.lastElementChild!.textContent = label;
    layer.append(node);
    const ang = (i / n) * Math.PI * 2 + 0.4;
    const start: [number, number] = [cx + Math.cos(ang) * far, cy + Math.sin(ang) * far];
    const hx = cx - 24 + Math.cos(ang) * 52;
    const hy = cy + Math.sin(ang) * 34;
    const path: Pt[] = [
      [0, ...start],
      [380 + i * 40, hx, hy],
      [900, hx + Math.cos(ang) * 8, hy + Math.sin(ang) * 6],
    ];
    return { node, path, c, t, start };
  });

  /* Guides: dragged along the edges of each part */
  const vx = dedupe([copy.x, copy.x + copy.w, figure.x, figure.x + figure.w, actions.x, actions.x + actions.w]);
  const hy = dedupe([name.y, name.y + name.h, copy.y, actions.y + actions.h]).filter((y) => y < vis);
  const guides = [...vx.map((x) => ["v", x] as const), ...hy.map((y) => ["h", y] as const)].slice(0, Math.min(8, n - 4));
  guides.forEach(([dir, at0], j) => {
    const a = agents[j]!;
    const t0 = 950 + j * 90;
    const line =
      dir === "v"
        ? add("guide", a.c, a.t, { width: "1px", height: `${vis}px`, transform: `translateX(${at0}px)` })
        : add("guide", a.c, a.t, { height: "1px", width: `${W}px`, transform: `translateY(${at0}px)` });
    const base = line.style.transform;
    const grow = dir === "v" ? "scaleY" : "scaleX";
    line.style.transformOrigin = "0 0";
    play(line, [{ transform: `${base} ${grow}(0)` }, { transform: `${base} ${grow}(1)` }], t0, 520, MOVE);
    fadeOut(line, 3700 + j * 30, 0.75);
    if (dir === "v") a.path.push([t0, at0, 8], [t0 + 520, at0, vis - 40]);
    else a.path.push([t0, 8, at0], [t0 + 520, W - 70, at0]);
    /* then hang around the layout */
    a.path.push([2500 + j * 70, W * (0.15 + ((j * 0.37) % 0.7)), vis * (0.2 + ((j * 0.23) % 0.6))]);
    a.path.push([3400 + j * 50, W * (0.12 + ((j * 0.53) % 0.76)), vis * (0.18 + ((j * 0.41) % 0.64))]);
  });

  /* Agents without a guide wander too */
  agents.slice(guides.length, n - 4).forEach((a, j) => {
    a.path.push([1500 + j * 90, W * (0.2 + ((j * 0.31) % 0.6)), vis * (0.25 + ((j * 0.27) % 0.5))]);
    a.path.push([2800 + j * 70, W * (0.1 + ((j * 0.47) % 0.8)), vis * (0.15 + ((j * 0.37) % 0.7))]);
  });

  /* Frames: the last four agents drag a labelled box over each part, then put it in place */
  const fr = hero.build.frames;
  const jobs: [string, Box][] = [
    [fr.name, name],
    [fr.portrait, { ...figure, h: Math.min(figure.h, H - figure.y) }],
    [fr.intro, copy],
    [fr.actions, actions],
  ];
  const crew = agents.slice(-4);
  jobs.forEach(([label, b], k) => {
    const a = crew[k]!;
    const tk = 1450 + k * 170;
    const frame = add("bframe", a.c, a.t, { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` });
    play(frame, [{ clipPath: "inset(0 100% 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], tk, 450, MOVE);
    fadeOut(frame, 3750 + k * 60);
    const tag = add("bframe-tag", a.c, a.t, { left: `${b.x - 1}px`, top: `${b.y}px`, bottom: "auto", transform: "translateY(-100%)" });
    tag.textContent = `${label} · ${Math.round(b.w)}×${Math.round(b.h)}`;
    play(tag, [{ opacity: 0 }, { opacity: 1 }], tk + 120, 200, "linear");
    fadeOut(tag, 3750 + k * 60);
    a.path.push([tk, b.x, b.y], [tk + 450, b.x + b.w, b.y + Math.min(b.h, vis - b.y - 30)]);
  });

  /* The name types in under a cursor */
  const [nameAgent, photoAgent, copyAgent, buttonAgent] = crew;
  const typeY = name.y + name.h * 0.55;
  nameAgent?.path.push([2250, name.x, typeY], [2850, name.x + name.w, typeY], [3500, name.x + name.w * 0.8, typeY - 30]);
  chars.forEach((ch, i) =>
    play(ch, [{ opacity: 0, transform: "translateY(0.15em)" }, { opacity: 1, transform: "none" }], 2250 + (i / chars.length) * 600, 380),
  );

  /* A scan line drags down the portrait */
  const scanX = figure.x + figure.w * 0.1;
  photoAgent?.path.push([2500, scanX, figure.y], [3300, scanX, figure.y + figure.h]);
  play(photo, [{ opacity: 1, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, clipPath: "inset(0 0 0 0)" }], 2500, 800, MOVE);
  if (photoAgent) {
    const scan = add("bscan", photoAgent.c, photoAgent.t, { width: `${figure.w}px` });
    play(scan, [{ transform: `translate(${figure.x}px, ${figure.y}px)` }, { transform: `translate(${figure.x}px, ${figure.y + figure.h}px)` }], 2500, 800, MOVE);
    play(scan, [{ opacity: 0 }, { opacity: 1, offset: 0.05 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }], 2500, 800, "linear");
  }

  /* The intro: greeting, then the headline (its own CSS intro), then the sub line */
  copyAgent?.path.push(
    [2650, titleBox.x + 12, titleBox.y - 8],
    [3000, titleBox.x + titleBox.w * 0.6, titleBox.y + titleBox.h * 0.5],
    [3300, sub.x + sub.w * 0.3, sub.y + sub.h * 0.4],
  );
  Array.from(copyEl?.children ?? []).forEach((child) => {
    if (child === title || child === copyEl?.lastElementChild) return;
    rise(child, 2650);
  });
  play(title, [{ opacity: 0 }, { opacity: 1 }], 2700, 150, "linear");
  at(2700, () => {
    if (!title) return;
    title.classList.remove("settled", "play");
    void title.offsetWidth;
    title.classList.add("play");
    window.dispatchEvent(new Event("hero:title"));
  });
  rise(copyEl?.lastElementChild, 3150);

  /* The buttons drop in where the last cursor points */
  const firstButton = box(buttons[0]);
  buttonAgent?.path.push([3200, firstButton.x + firstButton.w * 0.55, firstButton.y + firstButton.h * 0.5]);
  buttons.forEach((b, i) => rise(b, 3350 + i * 110));

  /* The four cursor tags join */
  tags.forEach((tag, i) =>
    play(tag, [{ opacity: 0, transform: "translate(-24px, 32px) scale(0.6)" }, { opacity: 1, transform: "none" }], 3500 + i * 120, 700),
  );

  /* The owner's cursor opens the file first, checks on the work and stays where it rests. Its
     waypoints are on the stage; it is moved relative to its resting place. */
  if (owner) {
    const rest = box(owner);
    const path: Pt[] = [
      [0, cx + 40, vis + 60],
      [380, cx - 12, cy - 60],
      [1000, cx - 18, cy - 66],
      [1650, name.x + name.w * 0.5, name.y + name.h * 0.25],
      [2350, figure.x + figure.w * 0.62, figure.y + figure.h * 0.2],
      [2950, titleBox.x + titleBox.w + 16, titleBox.y + 12],
      [3600, rest.x, rest.y],
    ];
    play(owner, frames(path.map(([t, x, y]) => [t, x - rest.x, y - rest.y])), 0, TOTAL, "linear");
    play(owner, [{ opacity: 0 }, { opacity: 1 }], 0, 200, "linear");
  }
  if (live) {
    /* The handle keeps its own spelling inside the all-caps pill */
    const handle = document.createElement("span");
    handle.className = "normal-case";
    handle.textContent = `@${site.handle}`;
    live.replaceChildren(handle, ` ${hero.build.opened}`);
  }
  at(650, () => {
    if (live && shown < 0) live.textContent = hero.build.joining;
  });

  /* Everyone leaves the way they came */
  agents.forEach((a, i) => {
    const last = a.path[a.path.length - 1]!;
    a.path.push([Math.max(last[0] + 100, 3850 + i * 30), last[1], last[2]], [4450 + i * 20, ...a.start]);
    play(a.node, frames(a.path), 0, TOTAL, "linear");
  });

  /* The pill counts agents and layers with a progress bar */
  const L = hero.build.layers;
  const { agentsUnit, layersUnit } = hero.build;
  play(bar, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 900, 3000, "linear");
  fadeOut(bar, 3950);
  const t0 = performance.now();
  let shown = -1;
  let raf = 0;
  const count = () => {
    const t = performance.now() - t0;
    const done = Math.round(L * Math.min(1, Math.max(0, (t - 900) / 3000)));
    if (t >= 900 && done !== shown && live) {
      shown = done;
      live.textContent = `${n} ${agentsUnit} · ${done}/${L} ${layersUnit}`;
    }
    if (t < SETTLE) raf = requestAnimationFrame(count);
  };
  raf = requestAnimationFrame(count);

  at(SETTLE, () => {
    finish();
    play(final, [{ opacity: 0, transform: "translateY(60%)" }, { opacity: 1, transform: "none" }], 0, 350);
  });
  at(TOTAL + 100, () => {
    anims.forEach((a) => a.cancel());
    anims.length = 0;
    layer.remove();
  });

  return () => {
    cancelAnimationFrame(raf);
    timers.forEach((t) => window.clearTimeout(t));
    anims.forEach((a) => a.cancel());
    layer.remove();
  };
}

function union(boxes: Box[]): Box {
  if (!boxes.length) return { x: 0, y: 0, w: 0, h: 0 };
  const x = Math.min(...boxes.map((b) => b.x));
  const y = Math.min(...boxes.map((b) => b.y));
  const r = Math.max(...boxes.map((b) => b.x + b.w));
  const b = Math.max(...boxes.map((b) => b.y + b.h));
  return { x, y, w: r - x, h: b - y };
}

function dedupe(values: number[]) {
  return values.filter((v, i) => values.findIndex((w) => Math.abs(w - v) < 8) === i);
}

/** A cursor's waypoints as keyframes, eased between each one. */
function frames(path: Pt[]): Keyframe[] {
  const sorted = [...path].sort((a, b) => a[0] - b[0]);
  const kf: Keyframe[] = sorted.map(([t, x, y]) => ({
    offset: Math.min(1, t / TOTAL),
    transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
    easing: MOVE,
  }));
  if (kf[0] && kf[0].offset !== 0) kf.unshift({ ...kf[0], offset: 0 });
  const last = kf[kf.length - 1];
  if (last && last.offset !== 1) kf.push({ ...last, offset: 1 });
  return kf;
}
