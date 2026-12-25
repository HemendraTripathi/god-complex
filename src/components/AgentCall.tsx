"use client";

import { useEffect, useRef, useState } from "react";
import {
  BRIEF,
  DECLINE_LINES,
  INTRO,
  OUTRO,
  PERSONA_OPENERS,
  TOPICS,
  type Persona,
  type TopicId,
} from "@/lib/script";
import { LINKS } from "@/lib/content";
import { type CallAudio, createCallAudio } from "@/lib/call-audio";
import { trackGaEvent } from "@/lib/ga-events";
import { toWords } from "@/lib/voice";
import VoiceOrb from "./VoiceOrb";

/** `words`: when each word is spoken, in ms. Without it the line keeps reading pace. */
type Msg = { id: number; role: "agent" | "user"; html: string; words?: number[] };
type Choice = { label: string; onPick: () => void; done?: boolean; end?: boolean };

const WORD_MS = 62;
const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/** A line of the call. The one being said arrives word by word. */
function Line({ html, live, times }: { html: string; live: boolean; times?: number[] }) {
  const words = toWords(html);
  if (!live) return words.map((w, i) => <span key={i} className={w.tone}>{w.text}</span>);
  return (
    <>
      <span className="sr-only">{words.map((w) => w.text).join("")}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className={`said ${w.tone}`} style={{ animationDelay: `${times ? Math.max(0, times[i] - 60) : i * WORD_MS}ms` }}>
            {w.text}
          </span>
        ))}
      </span>
    </>
  );
}

export default function AgentCall() {
  const [stage, setStage] = useState<"ring" | "call" | "ended">("ring");
  const [declineIdx, setDeclineIdx] = useState(-1);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [choices, setChoices] = useState<Choice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [away, setAway] = useState(false);

  const visited = useRef<Set<TopicId>>(new Set());
  const msgId = useRef(0);
  const rush = useRef(false);
  const wake = useRef<(() => void) | null>(null);
  const quiet = useRef(false);
  const audio = useRef<CallAudio | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLHeadingElement>(null);

  // The voice exists in the browser only; its first lines load as the section nears.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const voice = createCallAudio();
    audio.current = voice;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        voice.load(INTRO);
      },
      { rootMargin: "50% 0px" },
    );
    near.observe(el);

    // Scrolled past, or on another tab: the agent waits.
    let seen = true;
    const check = () => {
      const gone = !seen || document.hidden;
      setAway(gone);
      voice.hold(gone);
    };
    const here = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      check();
    });
    here.observe(el);
    document.addEventListener("visibilitychange", check);
    return () => {
      near.disconnect();
      here.disconnect();
      document.removeEventListener("visibilitychange", check);
      voice.dispose();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    if (stage === "ring") return;
    // Bring the call to fill the screen, and hand focus to what happens next.
    if (stage === "call") {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      rootRef.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      logRef.current?.focus({ preventScroll: true });
      const t = setInterval(() => setSeconds((s) => s + 1), 1000);
      return () => clearInterval(t);
    }
    endRef.current?.focus({ preventScroll: true });
  }, [stage]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, choices]);

  const push = (role: Msg["role"], html: string, words?: number[]) => {
    const id = ++msgId.current;
    setMessages((m) => [...m, { id, role, html, words }]);
  };

  /** Wait, unless the visitor has asked to skip ahead. */
  const pause = (ms: number) =>
    rush.current
      ? Promise.resolve()
      : new Promise<void>((done) => {
          const t = setTimeout(done, ms);
          wake.current = () => {
            clearTimeout(t);
            done();
          };
        });

  async function say(lines: string[]) {
    setChoices([]);
    setSpeaking(true);
    rush.current = false;
    for (const html of lines) {
      const voice = audio.current;
      const clip = quiet.current || rush.current ? undefined : voice?.clip(html);
      if (voice && clip) {
        voice.load(lines);
        // The words wait for the voice, so the two set off together.
        const { started, done } = voice.play(clip);
        if (await started) {
          push("agent", html, clip.words);
          await done;
          await pause(260);
          continue;
        }
        voice.stop();
      }
      push("agent", html);
      await pause(toWords(html).length * WORD_MS + 550);
    }
    setSpeaking(false);
  }

  function skip() {
    rush.current = true;
    audio.current?.stop();
    wake.current?.();
  }

  function setQuiet(on: boolean) {
    quiet.current = on;
    setMuted(on);
    if (on) audio.current?.stop();
    else if (stage === "call") audio.current?.unlock();
  }

  function pick(label: string) {
    push("user", label);
    logRef.current?.focus({ preventScroll: true });
  }

  function hub() {
    // The first words of whatever is asked next.
    if (!quiet.current) audio.current?.load([...Object.values(TOPICS).map((t) => t.lines[0]), OUTRO[0]]);
    const list: Choice[] = (Object.entries(TOPICS) as [TopicId, (typeof TOPICS)[TopicId]][]).map(([id, t]) => ({
      label: t.label,
      done: visited.current.has(id),
      onPick: async () => {
        visited.current.add(id);
        pick(t.label);
        await say(t.lines);
        hub();
      },
    }));
    list.push({
      label: "End the call",
      end: true,
      onPick: async () => {
        pick("End the call");
        await say(OUTRO);
        trackGaEvent("agent_demo_complete", { topics_visited: visited.current.size });
        setStage("ended");
      },
    });
    setChoices(list);
  }

  async function answer(silent = false) {
    setQuiet(silent);
    setStage("call");
    trackGaEvent("agent_demo_start", { sound: !silent });
    await say(INTRO);
    if (!quiet.current) audio.current?.load([...Object.values(PERSONA_OPENERS), ...BRIEF]);
    const who = (persona: Persona, label: string): Choice => ({
      label,
      onPick: async () => {
        pick(label);
        await say([PERSONA_OPENERS[persona], ...BRIEF]);
        hub();
      },
    });
    setChoices([
      who("recruiter", "I'm a recruiter"),
      who("founder", "Founder / hiring manager"),
      who("browsing", "Just browsing"),
    ]);
  }

  function replay() {
    setStage("ring");
    setDeclineIdx(-1);
    setMessages([]);
    setChoices([]);
    setSeconds(0);
    visited.current = new Set();
  }

  const ringing = stage === "ring";
  const mood = ringing ? "ringing" : stage === "ended" ? "ended" : speaking ? "speaking" : "listening";
  const lastId = messages.at(-1)?.id;
  // Everything since the visitor last spoke is the current answer; older turns step back.
  const turnStart = messages.findLastIndex((m) => m.role === "user");

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label="AI agent demo call"
      data-away={away || undefined}
      className={`relative flex min-h-svh flex-col overflow-hidden [overflow-anchor:none] lg:h-svh lg:min-h-[680px] ${ringing ? "" : "h-svh min-h-[600px]"}`}
    >
      {ringing && (
        <h2 className="display relative whitespace-nowrap px-5 pt-14 text-[13.4vw] !leading-[0.9] sm:px-8 lg:pt-10 lg:text-center lg:text-[min(13.6vw,33svh)]">
          Talk to my AI.
        </h2>
      )}
      {ringing && (
        <div className="title relative px-5 pt-5 text-[clamp(20px,1.75vw,29px)] !leading-[1.2] sm:px-8 lg:absolute lg:bottom-10 lg:left-0 lg:w-[29vw] lg:pt-0">
          <p>I build voice agents for a living. This one has a single job: convince you to hire me.</p>
          <div className="mt-6 flex gap-2.5">
            <button type="button" onClick={() => answer()} className="btn btn-paper">
              Answer
            </button>
            <button
              type="button"
              className="btn btn-glass"
              onClick={() => setDeclineIdx((v) => Math.min(v + 1, DECLINE_LINES.length - 1))}
            >
              Decline
            </button>
          </div>
        </div>
      )}

      {/* One sun for the whole call: it rings, steps aside to talk, and closes up when it is over. */}
      <div
        className={`aspect-square shrink-0 transition-[width,left,top] duration-1000 ease-smooth motion-reduce:transition-none max-lg:relative max-lg:mx-auto lg:absolute lg:-translate-x-1/2 lg:-translate-y-1/2 ${
          ringing
            ? "w-[min(74vw,440px)] max-lg:my-12 lg:left-1/2 lg:top-[calc(50%+min(5.6vw,13svh))] lg:w-[min(40vw,60svh)]"
            : "w-[min(38vw,22svh)] max-lg:mt-20 lg:left-[25%] lg:top-[53%] lg:w-[min(35vw,62svh)]"
        }`}
      >
        <VoiceOrb mood={mood} level={() => audio.current?.level() ?? null} />
        {ringing && (
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => answer()}
            className="absolute inset-0 cursor-pointer rounded-full"
          />
        )}
      </div>

      {ringing && (
        <div className="relative px-5 pb-14 text-[17px] leading-snug sm:px-8 lg:absolute lg:bottom-10 lg:right-8 lg:w-[23vw] lg:p-0 lg:text-[16px]">
          <p className="text-paper/65">{declineIdx < 0 ? "Incoming call" : "Hemendra\u2019s AI agent"}</p>
          <p aria-live="polite" className="font-semibold">
            {declineIdx < 0
              ? "Hemendra\u2019s AI agent. A scripted demo, with sound. Tap to reply."
              : DECLINE_LINES[declineIdx]}
          </p>
          <button
            type="button"
            onClick={() => answer(true)}
            className="mt-1 py-2 text-paper/65 underline underline-offset-4 hover:text-paper"
          >
            Answer without sound
          </button>
        </div>
      )}

      {!ringing && (
        <div className="flex min-h-0 flex-1 flex-col px-5 pb-6 pt-5 sm:px-8 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[50vw] lg:pb-10 lg:pl-0 lg:pr-8 lg:pt-24">
          <div className="flex shrink-0 items-center gap-5 text-[16px] text-paper/65">
            <span>{stage === "ended" ? "Call ended" : speaking ? "Speaking" : "Your turn"}</span>
            {stage === "call" ? (
              <button
                type="button"
                onClick={() => setQuiet(!muted)}
                className="btn btn-sm btn-glass ml-auto"
              >
                {muted ? "Unmute" : "Mute"}
              </button>
            ) : null}
            <span className={`tabular-nums ${stage === "ended" ? "ml-auto" : ""}`}>
              <span className="sr-only">Call duration </span>
              {fmt(seconds)}
            </span>
          </div>

          {stage === "call" ? (
            <>
              <div
                ref={logRef}
                role="log"
                aria-label="Conversation"
                tabIndex={-1}
                data-lenis-prevent
                className="call-log mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain"
              >
                <div className="mt-auto space-y-4 pt-10 lg:space-y-5">
                  {messages.map((m, i) =>
                    m.role === "agent" ? (
                      <p
                        key={m.id}
                        className={`title text-[clamp(20px,1.95vw,32px)] !leading-[1.25] transition-opacity duration-500 ${i < turnStart ? "opacity-50" : ""}`}
                      >
                        <span className="sr-only">Agent: </span>
                        <Line html={m.html} live={speaking && m.id === lastId} times={m.words} />
                      </p>
                    ) : (
                      <p key={m.id} className={`pt-3 text-[17px] font-semibold text-org ${i < turnStart ? "opacity-70" : ""}`}>
                        You: {m.html}
                      </p>
                    ),
                  )}
                </div>
              </div>

              <div role="group" aria-label="Your reply" className="mt-7 flex min-h-[176px] shrink-0 flex-wrap content-start gap-2 lg:min-h-[112px]">
                {speaking ? (
                  <button type="button" onClick={skip} className="btn btn-sm btn-glass">
                    Skip ahead
                  </button>
                ) : (
                  choices.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={c.onPick}
                      className={`btn btn-sm ${c.end ? "btn-org" : c.done ? "btn-glass !text-white/60" : "btn-glass"}`}
                    >
                      {c.label}
                      {c.done ? <span className="sr-only"> (already asked)</span> : null}
                    </button>
                  ))
                )}
              </div>
            </>
          ) : (
            <div className="my-auto py-8">
              <h3 ref={endRef} tabIndex={-1} className="display text-[clamp(60px,9.4vw,170px)]">
                Strong hire.
              </h3>
              <p className="title mt-6 max-w-[26ch] text-[clamp(20px,1.95vw,32px)] !leading-[1.25]">
                That&rsquo;s the agent&rsquo;s verdict after {fmt(seconds)}. Get a second opinion in twenty minutes.
              </p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <a href={LINKS.calendar} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
                  Book 20 minutes
                </a>
                <a href={`mailto:${LINKS.email}?subject=Let%27s%20talk%20hiring`} className="btn btn-glass">
                  Email me
                </a>
              </div>
              <button
                type="button"
                onClick={replay}
                className="mt-6 py-2 text-[16px] text-paper/65 underline underline-offset-4 hover:text-paper"
              >
                Replay the call
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
