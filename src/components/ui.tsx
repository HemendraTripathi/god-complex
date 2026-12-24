import type { ReactNode } from "react";
import { CASE, formatMetricValue } from "@/lib/content";

/** Headline whose words settle in one after another. Pure CSS, real text. */
export function RiseText({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      <span className="rise" style={{ animationDelay: `${from + i * 0.05}s` }}>
        {word}
      </span>{" "}
    </span>
  ));
}

export function SectionHead({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="reveal max-w-3xl">
      <h2 className="display text-[clamp(34px,5vw,60px)]">{title}</h2>
      {children ? (
        <p className="mt-5 max-w-2xl text-[clamp(17px,1.6vw,20px)] text-steel">
          {children}
        </p>
      ) : null}
    </div>
  );
}

/** Coloured opening panel shared by the inner pages. */
export function PageHero({
  tone,
  kicker,
  title,
  children,
}: {
  tone: "mint" | "lilac";
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="p-2 sm:p-3">
      <header className={`panel ${tone === "mint" ? "bg-mint" : "bg-lilac"}`}>
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20 sm:pt-44">
          <p className="text-[17px] font-medium">{kicker}</p>
          <h1 className="display mt-4 max-w-5xl text-[clamp(42px,7.4vw,100px)]">
            <RiseText text={title} />
          </h1>
          {children}
        </div>
      </header>
    </div>
  );
}

/** The three numbers, set large. No boxes, no counting up. */
export function Metrics() {
  return (
    <dl
      aria-label="Verified impact"
      className="grid gap-x-10 gap-y-8 sm:grid-cols-3"
    >
      {CASE.metrics.map((m) => (
        <div key={m.label} className="reveal flex flex-col-reverse justify-end">
          <dt className="mt-2 text-[17px] text-steel first-letter:uppercase">
            {m.label}
          </dt>
          <dd className="display text-[clamp(56px,8vw,104px)] tabular-nums">
            {formatMetricValue(m)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function VoiceBars({
  on = false,
  className = "",
  barClassName = "bg-current",
}: {
  on?: boolean;
  className?: string;
  barClassName?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center gap-[3px] ${on ? "voice-on" : ""} ${className}`}
    >
      {[0.1, 0.45, 0.2, 0.6, 0.3].map((delay) => (
        <span
          key={delay}
          className={`voice-bar h-full w-[3px] rounded-full ${barClassName}`}
          style={{ animationDelay: `-${delay}s` }}
        />
      ))}
    </span>
  );
}
