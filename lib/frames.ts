import { useSyncExternalStore } from "react";
import { frames } from "@/content/content";

/** 0 draft, 1 in review, 2 ready for dev, 3 shipped: how far the visitor has read a frame. Never goes back. */
export type Stage = 0 | 1 | 2 | 3;

type State = { current: string; child: string; stages: Record<string, Stage> };

const START: State = {
  current: frames[0]!.id,
  child: "",
  stages: Object.fromEntries(frames.map((f) => [f.id, 0 as Stage])),
};

let state = START;
let queued = 0;
const listeners = new Set<() => void>();

const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;

/** Reads where every frame is and tells the panel, the tags and the top bar, only if something changed. */
function measure() {
  queued = 0;
  const line = window.innerHeight * 0.6; // the reading line
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  let current = START.current;
  let child = "";
  let changed = false;
  const stages = { ...state.stages };

  for (const frame of frames) {
    const box = document.getElementById(frame.id)?.getBoundingClientRect();
    if (!box) continue;
    const read = atEnd ? 1 : (line - box.top) / box.height;
    const stage: Stage = read <= 0 ? 0 : read < 0.6 ? 1 : read < 1 ? 2 : 3;
    if (read > 0) {
      current = frame.id;
      child = frame.children?.findLast((c) => top(c.id) < line)?.id ?? "";
    }
    if (stage > stages[frame.id]!) {
      stages[frame.id] = stage;
      changed = true;
    }
  }
  if (!changed && current === state.current && child === state.child) return;
  state = { current, child, stages };
  listeners.forEach((l) => l());
}

const request = () => {
  queued ||= requestAnimationFrame(measure);
};

function subscribe(listener: () => void) {
  if (!listeners.size) {
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    request();
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
    cancelAnimationFrame(queued);
    queued = 0;
  };
}

/** The frame being read, and the stage each one has reached. */
export function useFrames(): State {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => START,
  );
}
