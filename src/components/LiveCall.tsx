"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { VoiceBars } from "@/components/ui";

type Lane = "small" | "large";

const TURNS: { caller: string; lane: Lane; why: string; agent: string }[] = [
  {
    caller: "Hi, I need to see a doctor this week.",
    lane: "small",
    why: "Simple booking request",
    agent: "I can book you Thursday at 2:40. Does that work?",
  },
  {
    caller: "Yes, but my insurance changed last month. Is that a problem?",
    lane: "large",
    why: "Needs real reasoning",
    agent: "It shouldn’t be. I’ll book it and flag the change so the clinic checks first.",
  },
  {
    caller: "Perfect, thank you.",
    lane: "small",
    why: "Just a confirmation",
    agent: "You’re booked. Calendar invite sent.",
  },
];

/** Each turn: caller speaks, router decides, agent answers. */
const PHASE_MS = [1900, 1500, 2300];
const LAST = TURNS.length * 3 - 1;
const HOLD_MS = 3200;

const LANES: { id: Lane; name: string; use: string }[] = [
  { id: "small", name: "Small model", use: "Fast and cheap" },
  { id: "large", name: "Large model", use: "Hard reasoning" },
];

function useCallScript<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- only knowable on the client
      setStep(LAST);
      setPaused(true);
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(Boolean(entry?.isIntersecting)),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused) return;
    const wait = step === LAST ? HOLD_MS : PHASE_MS[step % 3];
    const timer = setTimeout(() => setStep(step === LAST ? 0 : step + 1), wait);
    return () => clearTimeout(timer);
  }, [step, visible, paused]);

  const phase = step % 3;
  const turn = TURNS[Math.floor(step / 3)]!;
  const running = visible && !paused;
  return { ref, step, phase, turn, running, paused, setPaused };
}

/** A scripted call that shows the actual idea: every turn is routed by complexity. */
export default function LiveCall() {
  const { ref, step, phase, turn, running, paused, setPaused } = useCallScript<HTMLElement>();
  const speaker = phase === 0 ? "Caller speaking" : phase === 1 ? "Choosing a model" : "Agent speaking";

  return (
    <figure ref={ref} className="card w-full overflow-hidden text-ink">
      <figcaption className="flex items-center gap-3 px-5 pb-3 pt-5 sm:px-6">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${phase === 0 ? "bg-sand" : "bg-org"}`}
        >
          <VoiceBars on={running && phase !== 1} className="h-4" />
        </span>
        <span className="min-w-0 flex-1 leading-snug">
          <span className="title block text-[17px]">Clinic front desk</span>
          <span className="block text-[15px] text-steel">{speaker}</span>
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play example call" : "Pause example call"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/7 transition-colors hover:bg-ink/14"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            {paused ? (
              <path d="M4.5 2.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L5.4 2.1a.6.6 0 0 0-.9.5Z" />
            ) : (
              <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" />
            )}
          </svg>
        </button>
      </figcaption>

      <ol className="space-y-2.5 px-5 pb-5 sm:px-6">
        {TURNS.map((t, i) => (
          <li key={t.caller} className="space-y-2.5">
            <Bubble shown={step >= i * 3} side="caller">
              {t.caller}
            </Bubble>
            <Bubble shown={step >= i * 3 + 2} side="agent">
              {t.agent}
            </Bubble>
          </li>
        ))}
      </ol>

      <div className="border-t border-hair px-5 py-5 sm:px-6">
        <div className="grid grid-cols-2 rounded-[20px] bg-paper p-1">
          {LANES.map((lane) => {
            const on = phase > 0 && turn.lane === lane.id;
            return (
              <div key={lane.id} className="relative px-4 py-2.5 leading-snug">
                {on ? (
                  <motion.span
                    layoutId="lane"
                    className="absolute inset-0 rounded-2xl bg-org"
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  />
                ) : null}
                <span className="relative block text-[15px] font-semibold">{lane.name}</span>
                <span className="relative block text-[14px]">{lane.use}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 flex flex-wrap justify-between gap-x-4 text-[14px] text-steel">
          <span>{phase === 0 ? "Listening…" : turn.why}</span>
          <span>Example call, scripted</span>
        </p>
      </div>
    </figure>
  );
}

/** The same script on a phone, one turn at a time, big enough to read at a glance. */
export function PhoneCall() {
  const { ref, step, phase, turn, running, paused, setPaused } = useCallScript<HTMLDivElement>();
  return (
    <div ref={ref}>
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-org">
          <VoiceBars on={running && phase !== 1} className="h-4.5" />
        </span>
        <span className="flex-1 leading-snug">
          <span className="title block text-[18px]">Clinic front desk</span>
          <span className="block text-[14px] text-steel">Example call</span>
        </span>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="rounded-full bg-ink/8 px-3.5 py-2 text-[14px] font-semibold hover:bg-ink/15"
          aria-label={paused ? "Play example call" : "Pause example call"}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div key={Math.floor(step / 3)} className="mt-7 flex min-h-[250px] flex-col gap-4">
        <Bubble shown side="caller" big>
          {turn.caller}
        </Bubble>
        <p
          className={`flex items-center justify-between rounded-full px-4 py-2 text-[14px] font-semibold transition-colors duration-300 ${phase > 0 ? "bg-org" : "bg-ink/5 text-transparent"}`}
          aria-hidden={phase === 0}
        >
          <span>{turn.lane === "small" ? "Small model" : "Large model"}</span>
          <span>{turn.lane === "small" ? "Fast and cheap" : "Hard reasoning"}</span>
        </p>
        <Bubble shown={phase === 2} side="agent" big>
          {turn.agent}
        </Bubble>
      </div>
    </div>
  );
}

function Bubble({
  shown,
  side,
  big = false,
  children,
}: {
  shown: boolean;
  side: "caller" | "agent";
  big?: boolean;
  children: string;
}) {
  return (
    <p
      aria-hidden={!shown}
      className={`w-fit max-w-[86%] px-4 leading-snug ${big ? "py-3 text-[18px]" : "py-2.5 text-[15.5px]"} transition-all duration-500 ease-smooth ${
        side === "caller"
          ? "rounded-[20px] rounded-bl-md bg-sand"
          : "ml-auto rounded-[20px] rounded-br-md bg-coal text-white"
      } ${shown ? "" : "translate-y-2 !bg-ink/4 !text-transparent"}`}
    >
      <span className="sr-only">{side === "caller" ? "Caller: " : "Agent: "}</span>
      {children}
    </p>
  );
}
