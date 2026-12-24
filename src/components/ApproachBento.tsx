import type { ReactNode } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import { CASE } from "@/lib/content";

/** One small diagram per decision, in the order of CASE.approach. */
const DIAGRAMS: (() => ReactNode)[] = [Routing, Budget, Providers, Insights];
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function ApproachBento() {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {CASE.approach.map((item, i) => {
        const Diagram = DIAGRAMS[i];
        return (
          <SpotlightCard
            key={item.title}
            theme="light"
            spotlightColor="#ff4d00"
            className={`reveal flex flex-col !border-hair !bg-surface !shadow-none !rounded-lg !p-6 sm:!p-8 ${SPANS[i] ?? ""}`}
          >
            <div className="flex h-44 items-center" aria-hidden="true">
              {Diagram ? <Diagram /> : null}
            </div>
            <h3 className="title mt-6 text-[24px]">{item.title}</h3>
            <p className="mt-2 max-w-lg text-[16.5px] text-steel">{item.body}</p>
          </SpotlightCard>
        );
      })}
    </div>
  );
}

const UP = "M20 85 H190 C250 85 250 35 310 35 H470";
const DOWN = "M20 85 H190 C250 85 250 135 310 135 H470";

function Routing() {
  return (
    <svg viewBox="0 0 640 170" className="w-full overflow-visible text-[34px] sm:text-[18px]">
      <path d={UP} fill="none" stroke="var(--color-org)" strokeWidth="14" strokeLinecap="round" />
      <path d={DOWN} fill="none" stroke="var(--color-sand)" strokeWidth="14" strokeLinecap="round" />
      <circle cx="205" cy="85" r="17" fill="var(--color-coal)" />
      {[0, 0.9, 1.8, 2.7].map((delay, i) => (
        <circle
          key={delay}
          r="6"
          fill="var(--color-ink)"
          className="travel"
          style={{
            offsetPath: `path("${i === 2 ? DOWN : UP}")`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
      <text x="492" y="37" fill="var(--color-ink)" fontWeight="600" dominantBaseline="middle">Small</text>
      <text x="492" y="137" fill="var(--color-ink)" fontWeight="600" dominantBaseline="middle">Large</text>
    </svg>
  );
}

function Budget() {
  return (
    <div className="w-full text-[14px] font-medium">
      <div className="flex h-14 gap-1">
        {[
          ["Hear", 24, "bg-sand"],
          ["Route", 14, "bg-ink/10"],
          ["Think", 30, "bg-org"],
          ["Speak", 20, "bg-org/50"],
        ].map(([label, width, tone]) => (
          <span
            key={label}
            style={{ width: `${width}%` }}
            className={`flex items-center justify-center rounded-xl ${tone}`}
          >
            {label}
          </span>
        ))}
        <span className="flex-1 rounded-xl border-2 border-dashed border-ink/20" />
      </div>
      <div className="mt-3 flex justify-between text-steel">
        <span>Caller stops</span>
        <span>Latency budget</span>
      </div>
    </div>
  );
}

function Providers() {
  const rows = [
    { name: "A", picked: false, bars: [30, 70, 20, 90, 25, 60, 95, 30, 15, 80, 35, 65] },
    { name: "B", picked: true, bars: [40, 55, 70, 80, 75, 60, 70, 85, 75, 60, 50, 40] },
  ];
  return (
    <div className="w-full space-y-3">
      {rows.map((row) => (
        <div
          key={row.name}
          className={`flex h-[72px] items-center gap-5 rounded-[20px] px-5 ${row.picked ? "bg-org" : "bg-ink/6 text-steel"}`}
        >
          <span className="title w-4 text-[19px]">{row.name}</span>
          <span className="flex h-9 flex-1 items-center gap-[5px]">
            {row.bars.map((h, i) => (
              <span key={i} className="w-1 rounded-full bg-current" style={{ height: `${h}%` }} />
            ))}
          </span>
          {row.picked ? (
            <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m4 10.5 4 4 8-9" />
            </svg>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Insights() {
  const line = "M10 105 C70 105 80 60 130 65 S200 135 260 125 S340 40 400 45 S520 60 630 20";
  return (
    <svg viewBox="0 0 640 170" className="w-full overflow-visible text-[34px] sm:text-[18px]">
      <path d={`${line} V165 H10 Z`} fill="var(--color-org)" opacity="0.35" />
      <path d={line} fill="none" stroke="var(--color-accent)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="245" cy="127" r="10" fill="var(--color-sand)" stroke="var(--color-coal)" strokeWidth="4" />
      <text x="245" y="163" textAnchor="middle" fill="var(--color-ink)" fontWeight="600">Key moment</text>
      <circle cx="400" cy="45" r="10" fill="var(--color-org)" stroke="var(--color-coal)" strokeWidth="4" />
      <text x="400" y="22" textAnchor="middle" fill="var(--color-ink)" fontWeight="600">Goal met</text>
    </svg>
  );
}
