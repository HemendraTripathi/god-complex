"use client";

import { useEffect, useRef, useState } from "react";
import { CASE } from "@/lib/content";

const HOP_MS = 1100;

const ICONS: Record<string, string> = {
  call: "M7 3.5 9.5 8 7.8 10a12 12 0 0 0 6.2 6.2l2-1.7 4.5 2.5v3c0 .6-.4 1-1 1A16.5 16.5 0 0 1 3 4.5c0-.6.4-1 1-1Z",
  tel: "M4 18v-3M8.5 18v-6M13 18V9M17.5 18V5",
  orch: "M4 12h5l4-6h7M9 12l4 6h7M17.5 3.5 20 6l-2.5 2.5M17.5 15.5 20 18l-2.5 2.5",
  runtime: "M7 7h10v10H7zM10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5",
  voice: "M4 19.5h16M5 15l4-5 4 3 6-8",
};

/** The production voice path, one stop at a time. */
export default function ArchitectureFlow() {
  const hops = CASE.architecture;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setRunning(Boolean(entry?.isIntersecting)),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setActive((n) => (n + 1) % hops.length), HOP_MS);
    return () => clearInterval(timer);
  }, [running, hops.length]);

  return (
    <figure ref={ref}>
      <ol className="grid md:grid-cols-5">
        {hops.map((hop, i) => {
          const on = i === active;
          const first = i === 0;
          return (
            <li
              key={hop.id}
              className="relative flex gap-5 pb-8 last:pb-0 md:block md:pb-0 md:pr-6"
            >
              {!first ? (
                <span
                  aria-hidden="true"
                  className="absolute -top-8 left-7 h-8 w-0.5 bg-ink/15 md:left-auto md:right-full md:top-7 md:h-0.5 md:w-[calc(100%-5rem)] md:mr-3"
                />
              ) : null}
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-all duration-500 ease-smooth ${
                  on ? "scale-110 bg-mint" : "bg-surface shadow-soft"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={ICONS[hop.id]} />
                </svg>
              </span>
              <span className="block pt-1 md:pt-5">
                <span className="title block text-[19px]">{hop.label}</span>
                <span className="mt-1 block text-[15px] leading-snug text-steel">
                  {hop.detail}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-10 text-[16px] text-steel">
        We own the path end to end. Cost and latency are visible on every turn.
      </figcaption>
    </figure>
  );
}
