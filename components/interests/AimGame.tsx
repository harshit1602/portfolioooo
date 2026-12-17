"use client";

import { useEffect, useState } from "react";
import { outside } from "@/content/content";

const { game, items } = outside.interests;
const SECONDS = 10;
const START = { x: 50, y: 50 };

/** A ten second aim game. The first hit starts the clock; every hit moves the target. */
export function AimGame() {
  const [at, setAt] = useState(START);
  const [hits, setHits] = useState(0);
  const [left, setLeft] = useState(0);
  const playing = left > 0;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      setLeft(left - 1);
      if (left === 1) setAt(START);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [left, playing]);

  const hit = () => {
    setHits(playing ? hits + 1 : 1);
    if (!playing) setLeft(SECONDS);
    setAt({ x: 12 + Math.random() * 76, y: 18 + Math.random() * 64 });
  };

  const status = playing ? `${left}s · ${hits}` : hits ? `${hits} ${hits === 1 ? game.hit : game.hits}. ${game.again}` : game.start;

  return (
    <>
      <div className="aim">
        <button
          type="button"
          className="aim-target"
          data-idle={!playing || undefined}
          aria-label={game.target}
          style={{ left: `${at.x}%`, top: `${at.y}%` }}
          onClick={hit}
        >
          <span key={hits} aria-hidden="true" />
        </button>
      </div>
      <div className="toy-foot">
        <h4>{items.esports}</h4>
        <p className="label" aria-live={playing ? "off" : "polite"}>
          {status}
        </p>
      </div>
    </>
  );
}
