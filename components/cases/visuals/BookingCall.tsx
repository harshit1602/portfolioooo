"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cases } from "@/content/content";
import { VoiceWave, type WaveMode } from "./VoiceWave";

const { call } = cases.quibble.hotel;

type Phase = "ringing" | "agent" | "choose" | "you" | "ended";
type Option = { say: string; value: string; again?: boolean };
type Line = { text: string; clip: string };

/** Roughly how long a line takes to say, in seconds, for lines without a clip */
const spokenFor = (text: string) => 0.5 + text.split(" ").length * 0.29;

/**
 * The booking as a phone call the visitor takes part in: they pick up, hear the agent, and answer with
 * one of the lines on offer. What is said shows as a subtitle in time with the voice, and each answer
 * fills a step of the booking. The agent's lines are clips in public/voice, loaded as the card comes
 * near, so they start without a wait. Nothing is recorded or sent anywhere.
 */
export function BookingCall() {
  const root = useRef<HTMLElement>(null);
  const options = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("ringing");
  const [turn, setTurn] = useState(0);
  const [line, setLine] = useState("");
  const [lineTime, setLineTime] = useState(0);
  const [picks, setPicks] = useState<Option[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [sound, setSound] = useState(true);
  const onScreen = useRef(true);
  const timer = useRef(0);
  const clips = useRef(new Map<string, AudioBuffer>());
  const audio = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const playing = useRef<AudioBufferSourceNode | null>(null);
  const connecting = useRef(false);

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    if (!playing.current) return;
    playing.current.onended = null;
    playing.current.stop();
    playing.current = null;
  }, []);

  /* Load the clips when the card is a screen away, and hold the call while it is out of sight */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const load = async ({ clip }: Line) => {
      const data = await (await fetch(clip)).arrayBuffer();
      clips.current.set(clip, await new OfflineAudioContext(1, 1, 48000).decodeAudioData(data));
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        /* A clip that fails to load leaves its line as a silent subtitle */
        [...call.turns.map((t) => t.ask), call.goodbye].forEach((l) => void load(l).catch(() => undefined));
      },
      { rootMargin: "100%" },
    );
    const seen = new IntersectionObserver(([entry]) => {
      onScreen.current = entry?.isIntersecting ?? true;
      const ctx = audio.current?.ctx;
      if (ctx) void (onScreen.current ? ctx.resume() : ctx.suspend());
    });
    near.observe(el);
    seen.observe(el);
    return () => {
      near.disconnect();
      seen.disconnect();
      stop();
      void audio.current?.ctx.close();
      audio.current = null;
    };
  }, [stop]);

  const live = phase === "agent" || phase === "choose" || phase === "you";

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => onScreen.current && setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [live]);

  /* Keyboard users land on the first answer when it is their turn */
  useEffect(() => {
    const active = document.activeElement;
    if (phase !== "choose" && phase !== "ended") return;
    if (active === document.body || root.current?.contains(active)) {
      options.current?.querySelector("button")?.focus({ preventScroll: true });
    }
  }, [phase, turn]);

  const agentSays = ({ text, clip }: Line, next: Phase) => {
    stop();
    const out = audio.current;
    const buffer = clips.current.get(clip);
    const then = () => setPhase(next);
    if (out && buffer && (out.ctx.state === "running" || !onScreen.current)) {
      const source = out.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(out.gain);
      if (analyser.current) source.connect(analyser.current);
      source.onended = then;
      source.start();
      playing.current = source;
    } else {
      timer.current = window.setTimeout(then, spokenFor(text) * 1000);
    }
    setLine(text);
    setLineTime(buffer?.duration ?? spokenFor(text));
    setPhase("agent");
  };

  const ask = (i: number) => {
    const next = call.turns[i];
    if (!next) return;
    setTurn(i);
    agentSays(next.ask, "choose");
  };

  /* Opening audio takes a moment, so it starts as the pointer or focus reaches the card */
  const openAudio = () => {
    if (audio.current || !("AudioContext" in window)) return;
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = sound ? 1 : 0;
    gain.connect(ctx.destination);
    analyser.current = ctx.createAnalyser();
    audio.current = { ctx, gain };
  };

  /* Browsers only allow sound after a click. The phone keeps ringing until the speakers are really on, so
     the first words and their subtitle start together. With no audio, the call runs on subtitles. */
  const pickUp = async () => {
    if (connecting.current) return;
    connecting.current = true;
    openAudio();
    const ctx = audio.current?.ctx;
    void ctx?.resume().catch(() => undefined);
    for (let i = 0; ctx && ctx.currentTime === 0 && i < 75; i++) await new Promise((r) => window.setTimeout(r, 20));
    connecting.current = false;
    if (!root.current) return;
    setSeconds(0);
    setPicks([]);
    ask(0);
  };

  const answer = (option: Option) => {
    stop();
    setPicks(option.again ? [] : [...picks, option]);
    setLine(option.say);
    setLineTime(spokenFor(option.say));
    setPhase("you");
    timer.current = window.setTimeout(() => {
      if (option.again) ask(0);
      else if (turn + 1 < call.turns.length) ask(turn + 1);
      else agentSays(call.goodbye, "ended");
    }, spokenFor(option.say) * 1000);
  };

  const hangUp = () => {
    stop();
    setPicks([]);
    setTurn(0);
    setPhase("ringing");
  };

  /* Muting keeps the call going at the same pace */
  const toggleSound = () => {
    if (audio.current) audio.current.gain.gain.value = sound ? 0 : 1;
    setSound(!sound);
  };

  const mode: WaveMode = phase === "ringing" ? "ring" : phase === "choose" ? "quiet" : phase === "ended" ? "off" : phase;
  const status = { ringing: call.ringing, agent: call.agent, choose: call.yourTurn, you: call.you, ended: call.ended }[phase];
  const caption = phase === "ringing" ? call.intro : phase === "ended" ? call.outro : line;
  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  const replies: readonly Option[] = call.turns[turn]?.replies ?? [];
  /* Each word lights up when the voice reaches it */
  const wordAt = (i: number) => {
    if (!live) return 0;
    const before = caption.split(" ").slice(0, i).join(" ").length;
    return (before / caption.length) * lineTime;
  };

  return (
    <figure ref={root} className="vis on-paper call" onPointerEnter={openAudio} onFocus={openAudio}>
      <div className="flex items-center justify-between gap-4">
        <figcaption className="label text-mute">{call.label}</figcaption>
        <button type="button" className="call-tool label" onClick={toggleSound}>
          {sound ? call.soundOn : call.soundOff}
        </button>
      </div>

      <div className="call-screen">
        <VoiceWave mode={mode} analyser={analyser} />
        <p className="label flex items-center justify-center gap-3">
          <span className="call-light" data-on={live || phase === "ringing" || undefined} aria-hidden="true" />
          <span className={phase === "you" ? "text-paper" : "text-signal"}>{status}</span>
          {phase !== "ringing" && <span className="text-paper/60 tabular-nums">{clock}</span>}
        </p>
      </div>

      <p className="call-line" aria-live="polite">
        <span className="sr-only">{caption}</span>
        <span key={caption} aria-hidden="true">
          {caption.split(" ").map((word, i) => (
            <span key={i} className="call-word" style={{ animationDelay: `${wordAt(i).toFixed(2)}s` }}>
              {word}{" "}
            </span>
          ))}
        </span>
      </p>

      <div ref={options} className="call-actions">
        {(phase === "ringing" || phase === "ended") && (
          <button type="button" className="btn btn-primary btn-sm" onClick={pickUp}>
            {phase === "ended" ? call.callAgain : call.pickUp}
          </button>
        )}
        {phase === "choose" &&
          replies.map((r) => (
            <button key={r.say} type="button" className="call-say" onClick={() => answer(r)}>
              <span className="call-mic" aria-hidden="true" />“{r.say}”
            </button>
          ))}
        {(phase === "agent" || phase === "you") && (
          <button type="button" className="call-tool label" onClick={hangUp}>
            {call.hangUp}
          </button>
        )}
      </div>

      <ol className="call-steps">
        {call.turns.map((t, i) => {
          const value = picks[i]?.value;
          return (
            <li key={t.step} data-on={value ? "" : undefined} aria-current={live && i === turn ? "step" : undefined}>
              <span className="call-step-name">{t.step}</span>
              <span className="call-step-value">{value ?? <span aria-hidden="true">·</span>}</span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
