"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BRIEF,
  DECLINE_LINES,
  INTRO,
  OUTRO,
  PERSONA_OPENERS,
  TOPICS,
  type CrmSection,
  type Persona,
  type TopicId,
} from "@/lib/script";
import BharatMark from "./BharatMark";
import { VoiceBars } from "./ui";
import { LINKS } from "@/lib/content";
import { trackGaEvent } from "@/lib/ga-events";

type Msg = { id: number; role: "agent" | "user"; html: string };
type Choice = { label: string; onPick: () => void; done?: boolean; end?: boolean };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/* ---------------- lead file (right column) ---------------- */
const METRICS = [
  { to: 500, suffix: "+", label: "businesses served" },
  { to: 20, prefix: "~", suffix: "%", label: "lower LLM inference cost" },
  { to: 40, prefix: "~", suffix: "%", label: "fewer cancellations" },
  { to: 150, suffix: "+", label: "students taught" },
];

const FILE_PROJECTS = [
  { n: "Callin.io", t: "Production", d: "Voice pipeline: WebSockets + SIP, multi-LLM orchestration" },
  { n: "CondoMail", t: "Live", d: "AI email agents, live with early adopters" },
  { n: "Realead", t: "Beta", d: "AI qualification calls, the tech behind this demo" },
];

function FileSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      data-file-section
      className="border-b border-hair px-6 py-5 last:border-none"
    >
      <h4 className="mb-3 text-[15px] font-medium text-steel">{title}</h4>
      {children}
    </motion.div>
  );
}

function LeadFile({
  revealed,
  qualified,
}: {
  revealed: CrmSection[];
  qualified: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nodes = el.querySelectorAll("[data-file-section]");
    nodes[nodes.length - 1]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [revealed]);

  const has = (s: CrmSection) => revealed.includes(s);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center justify-between px-6 pb-2 pt-5">
        <h3 className="title text-[18px]">Lead file</h3>
        <span
          className={`rounded-full px-3 py-1 text-[14px] font-medium transition-colors duration-500 ${
            qualified ? "bg-mint" : "bg-lilac"
          }`}
        >
          {qualified ? "Qualified" : "Qualifying"}
        </span>
      </div>

      <div ref={ref} className="thin-scroll min-h-0 flex-1 overflow-y-auto">
        {has("profile") && (
          <FileSection title="Candidate">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pine text-[15px] font-semibold text-white">
                HT
              </div>
              <div>
                <div className="text-[16px] font-semibold">Hemendra Tripathi</div>
                <div className="text-[15px] leading-snug text-steel">
                  AI Voice Engineer · Technical Lead
                </div>
                <div className="flex flex-wrap items-center gap-x-[0.4em] text-[14px] text-steel">
                  Udaipur, IN <BharatMark /> · Fully remote
                </div>
              </div>
            </div>
          </FileSection>
        )}

        {has("role") && (
          <FileSection title="Current engagement">
            {[
              ["Product", "Callin.io: AI voice SaaS"],
              ["Role", "Technical Lead · AI Engineer"],
              ["Team", "Callin.io engineering"],
              ["Owns", "Architecture · spend · roadmap"],
              ["Suite", "+ CondoMail · + Realead"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between gap-4 py-1 text-[15px]"
              >
                <span className="text-steel">{k}</span>
                <span className="text-right font-semibold">{v}</span>
              </div>
            ))}
          </FileSection>
        )}

        {has("metrics") && (
          <FileSection title="Verified impact">
            <div className="grid grid-cols-2 gap-2">
              {METRICS.map((m) => (
                <div key={m.label} className="rounded-2xl bg-paper p-3.5">
                  <div className="title text-[25px]">
                    {m.prefix}
                    {m.to}
                    {m.suffix}
                  </div>
                  <div className="mt-0.5 text-[14px] leading-snug text-steel">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </FileSection>
        )}

        {has("stack") && (
          <FileSection title="Arsenal">
            <div className="flex flex-wrap gap-1.5">
              {[
                "Multi-LLM orchestration",
                "Self-hosted LLM analytics",
                "SIP · WebRTC",
                "STT · TTS",
                "React / Next.js",
                "Node / NestJS",
                "Stripe billing",
                "AWS · Docker · Redis",
              ].map((c) => (
                <span
                  key={c}
                  className="tag"
                >
                  {c}
                </span>
              ))}
            </div>
          </FileSection>
        )}

        {has("projects") && (
          <FileSection title="Shipped">
            {FILE_PROJECTS.map((p) => (
              <div
                key={p.n}
                className="py-2 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-semibold">{p.n}</span>
                  <span className="text-[14px] text-accent">
                    {p.t}
                  </span>
                </div>
                <div className="text-[15px] leading-snug text-steel">{p.d}</div>
              </div>
            ))}
          </FileSection>
        )}

        {has("note") && (
          <FileSection title="Agent's note">
            <p className="rounded-2xl bg-lilac p-4 text-[15px] leading-snug">
              Rare profile: an AI Voice Engineer and Technical Lead who owns the
              architecture and the infrastructure bill. Ships systems that hold
              up on real calls.
            </p>
          </FileSection>
        )}
      </div>
    </div>
  );
}

function CallButton({
  label,
  tone,
  iconClass = "",
  onClick,
}: {
  label: string;
  tone: string;
  iconClass?: string;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className="group text-[16px] font-medium">
      <span
        className={`mb-2.5 flex h-18 w-18 items-center justify-center rounded-full text-white transition-transform duration-300 ease-smooth group-hover:scale-110 group-active:scale-95 ${tone}`}
      >
        <svg viewBox="0 0 24 24" className={`h-7 w-7 ${iconClass}`} fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" />
        </svg>
      </span>
      {label}
    </button>
  );
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/* ---------------- main component ---------------- */
export default function AgentCall() {
  const [stage, setStage] = useState<"ring" | "call">("ring");
  const [declineIdx, setDeclineIdx] = useState(-1);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [choices, setChoices] = useState<Choice[]>([]);
  const [revealed, setRevealed] = useState<CrmSection[]>([]);
  const [qualified, setQualified] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [visitedCount, setVisitedCount] = useState(0);

  const visitedRef = useRef<Set<TopicId>>(new Set());
  const msgId = useRef(0);
  const secondsRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  function resetCall() {
    setStage("ring");
    setDeclineIdx(-1);
    setMessages([]);
    setTyping(false);
    setChoices([]);
    setRevealed([]);
    setQualified(false);
    setShowSummary(false);
    setSeconds(0);
    setVisitedCount(0);
    visitedRef.current = new Set();
    msgId.current = 0;
    secondsRef.current = 0;
  }

  useEffect(() => {
    if (stage !== "call" || qualified) return;
    const t = setInterval(() => {
      secondsRef.current += 1;
      setSeconds(secondsRef.current);
    }, 1000);
    return () => clearInterval(t);
  }, [stage, qualified]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, choices]);

  useEffect(() => {
    if (!showSummary) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusables = dialog
      ? Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE))
      : [];
    focusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        resetCall();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const nodes = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [showSummary]);

  const push = (role: Msg["role"], html: string) =>
    setMessages((m) => [...m, { id: ++msgId.current, role, html }]);

  async function say(lines: string[]) {
    setChoices([]);
    for (const html of lines) {
      setTyping(true);
      await sleep(Math.min(500 + html.length * 5, 1500));
      setTyping(false);
      push("agent", html);
      await sleep(200);
    }
  }

  const reveal = (s: CrmSection) =>
    setRevealed((r) => (r.includes(s) ? r : [...r, s]));

  function hub() {
    const visited = visitedRef.current;
    const list: Choice[] = (
      Object.entries(TOPICS) as [TopicId, (typeof TOPICS)[TopicId]][]
    ).map(([id, t]) => ({
      label: (visited.has(id) ? "✓ " : "") + t.label,
      done: visited.has(id),
      onPick: async () => {
        visited.add(id);
        setVisitedCount(visited.size);
        push("user", t.label);
        reveal(t.crm);
        await say(t.lines);
        hub();
      },
    }));
    list.push({
      label: "End call, summarize",
      end: true,
      onPick: async () => {
        push("user", "End call, summarize");
        await say(OUTRO);
        setQualified(true);
        trackGaEvent("agent_demo_complete", {
          topics_visited: visitedRef.current.size,
        });
        await sleep(600);
        setShowSummary(true);
      },
    });
    setChoices(list);
  }

  async function afterWho(persona: Persona, label: string) {
    push("user", label);
    await say([PERSONA_OPENERS[persona], ...BRIEF]);
    hub();
  }

  async function answer() {
    setStage("call");
    trackGaEvent("agent_demo_start");
    await sleep(400);
    reveal("profile");
    await say(INTRO);
    setChoices([
      { label: "I'm a recruiter", onPick: () => afterWho("recruiter", "I'm a recruiter") },
      { label: "Founder / hiring manager", onPick: () => afterWho("founder", "Founder / hiring manager") },
      { label: "Just browsing", onPick: () => afterWho("browsing", "Just browsing") },
    ]);
  }

  return (
    <div
      className="card relative overflow-hidden"
      role="region"
      aria-label="Live AI agent demo"
    >
      {stage === "call" && (
        <div className="on-dark flex items-center gap-3 bg-pine px-5 py-3.5 text-white sm:px-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mint text-pine">
            <VoiceBars on={typing} className="h-4" />
          </span>
          <span className="flex-1 leading-snug">
            <span className="title block text-[17px]">Hemendra&rsquo;s AI agent</span>
            <span className="block text-[14px] text-white/75">
              {qualified ? "Call ended" : typing ? "Speaking" : "Listening"}
            </span>
          </span>
          <span className="text-[17px] font-medium tabular-nums" aria-live="off">
            <span className="sr-only">Call duration </span>
            {fmt(seconds)}
          </span>
        </div>
      )}

      {/* ring */}
      {stage === "ring" && (
        <div className="flex min-h-[560px] flex-col items-center justify-center bg-lilac px-6 py-16 text-center">
          <div className="relative mb-9 h-28 w-28">
            <span className="call-ring absolute inset-0 rounded-full bg-white/70" />
            <span className="call-ring absolute inset-0 rounded-full bg-white/70 [animation-delay:1.2s]" />
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-pine text-mint">
              <VoiceBars on className="h-9 !gap-[5px]" barClassName="bg-current !w-[5px]" />
            </div>
          </div>
          <p className="text-[17px] font-medium">Incoming call</p>
          <h3 className="display mt-1 text-[clamp(34px,4.4vw,54px)]">
            Hemendra&rsquo;s AI agent
          </h3>
          <p className="mt-4 max-w-sm text-[17px]">
            Built on the same stack as his production voice agents. Its only
            job: qualify you as a hiring lead.
          </p>
          <div className="mt-10 flex items-start gap-14">
            <CallButton
              label="Decline"
              tone="bg-hangup"
              iconClass="rotate-[135deg]"
              onClick={() => setDeclineIdx((i) => Math.min(i + 1, DECLINE_LINES.length - 1))}
            />
            <CallButton label="Answer" tone="bg-accent" onClick={answer} />
          </div>
          <AnimatePresence>
            {declineIdx >= 0 && (
              <motion.p
                key={declineIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 max-w-sm rounded-[20px] bg-white px-5 py-3.5 text-[16px] leading-snug"
              >
                {DECLINE_LINES[declineIdx]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* call — transcript + lead file (stacked below xl) */}
      {stage === "call" && (
        <div className="grid grid-cols-1 lg:h-[640px] lg:grid-cols-[1fr_380px]">
          <div className="flex h-[700px] min-h-0 flex-col lg:h-auto">
            <div ref={scrollRef} className="thin-scroll min-h-0 flex-1 space-y-3 overflow-y-auto bg-paper p-5 sm:p-7">
              {messages.map((m) =>
                m.role === "agent" ? (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-fit max-w-[88%] rounded-[22px] rounded-bl-md bg-white px-5 py-3 sm:max-w-[75%]"
                  >
                    <span className="sr-only">Agent: </span>
                    <div
                      className="msg-html text-[16px] leading-normal"
                      dangerouslySetInnerHTML={{ __html: m.html }}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="ml-auto w-fit max-w-[88%] rounded-[22px] rounded-br-md bg-lilac px-5 py-3 text-[16px] leading-normal sm:max-w-[75%]"
                  >
                    {m.html}
                  </motion.div>
                ),
              )}
              {typing && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex w-max items-center gap-1.5 rounded-[22px] rounded-bl-md bg-white px-5 py-4"
                >
                  <span className="sr-only">Agent is typing</span>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      className="dot h-2 w-2 rounded-full bg-accent"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="min-h-[92px] shrink-0 border-t border-hair p-4 sm:px-6">
              {visitedCount > 0 && choices.length > 0 && (
                <div className="mb-2.5 text-[14px] text-steel">
                  {visitedCount}/5 topics. The summary improves as you ask.
                </div>
              )}
              <div
                role="group"
                aria-label="Conversation choices"
                className="flex flex-wrap gap-2"
              >
                {choices.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={c.onPick}
                    className={`min-h-11 rounded-full px-4.5 py-2 text-[15px] font-medium transition-colors duration-200 ${
                      c.end
                        ? "bg-pine text-white hover:bg-accent"
                        : c.done
                          ? "bg-ink/5 text-steel hover:bg-ink/10"
                          : "bg-mint hover:bg-lilac"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
                {choices.length === 0 && !typing && (
                  <span className="text-[15px] text-steel">
                    Agent is speaking…
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="max-h-[380px] min-h-0 border-t border-hair max-lg:flex max-lg:flex-col lg:h-full lg:max-h-none lg:border-l lg:border-t-0">
            <LeadFile revealed={revealed} qualified={qualified} />
          </div>
        </div>
      )}

      {/* summary overlay */}
      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-10 flex items-center justify-center overflow-y-auto bg-pine/50 p-4 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) resetCall();
            }}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="call-summary-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="relative m-auto w-full max-w-lg rounded-[28px] bg-white p-6 shadow-soft sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-mint px-3.5 py-1.5 text-[15px] font-semibold">
                  Strong hire
                </span>
                <button
                  type="button"
                  onClick={resetCall}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ink/7 transition-colors hover:bg-ink/14"
                  aria-label="Close summary and reset call"
                >
                  <span className="absolute h-0.5 w-4 rotate-45 rounded-full bg-ink" />
                  <span className="absolute h-0.5 w-4 -rotate-45 rounded-full bg-ink" />
                </button>
              </div>
              <div>
                <h3 id="call-summary-title" className="display mt-4 text-[42px]">
                  Lead qualified.
                </h3>
                <div className="mt-5 text-[16px]">
                  {[
                    ["Candidate", "Hemendra Tripathi"],
                    ["Role fit", "Technical Lead · AI Engineer"],
                    ["Duration", `${fmt(seconds)}, worth every second`],
                    ["Sentiment", "Extremely interested"],
                    ["Risk of waiting", "He joins your competitor"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex justify-between gap-4 border-b border-hair py-2.5"
                    >
                      <span className="text-steel">
                        {k}
                      </span>
                      <span className="text-right font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={LINKS.calendar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary flex-1"
                  >
                    Book 20 minutes
                  </a>
                  <a
                    href={`mailto:${LINKS.email}?subject=Let%27s%20talk%20hiring`}
                    className="btn btn-quiet flex-1"
                  >
                    Email Hemendra
                  </a>
                </div>
                <button
                  type="button"
                  onClick={resetCall}
                  className="mt-5 w-full text-center text-[15px] text-steel underline-offset-4 hover:text-ink hover:underline"
                >
                  Replay call
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
