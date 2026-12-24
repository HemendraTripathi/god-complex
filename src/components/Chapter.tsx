import type { ReactNode } from "react";
import LiveCall from "@/components/LiveCall";
import MockVisual from "@/components/MockVisual";
import type { WorkItem } from "@/lib/content";

const TONES: Record<WorkItem["visual"], { ground: string; rule: string; quiet: string }> = {
  callin: { ground: "on-dark bg-coal text-paper", rule: "border-paper/25", quiet: "text-paper/70" },
  condo: { ground: "bg-sand", rule: "border-ink/25", quiet: "text-ink/75" },
  realead: { ground: "bg-paper", rule: "border-ink/25", quiet: "text-steel" },
};

/** One project, one screen, the same three questions every time. */
export default function Chapter({ item, children }: { item: WorkItem; children?: ReactNode }) {
  const tone = TONES[item.visual];
  return (
    <article className={`chapter flex items-center ${tone.ground}`}>
      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-16">
        <div>
          <h3 className="display text-[clamp(52px,8vw,124px)]">{item.name}</h3>
          <p className="title mt-5 max-w-xl text-[clamp(22px,2.1vw,31px)]">{item.line}</p>
          <dl className="mt-9">
            {item.facts.map(([k, v]) => (
              <div key={k} className={`grid gap-x-6 gap-y-1 border-t py-4 sm:grid-cols-[130px_1fr] ${tone.rule}`}>
                <dt className={tone.quiet}>{k}</dt>
                <dd className={k === "Result" ? "font-semibold" : ""}>{v}</dd>
              </div>
            ))}
            <div className={`grid gap-x-6 gap-y-1 border-t py-4 sm:grid-cols-[130px_1fr] ${tone.rule}`}>
              <dt className={tone.quiet}>Built with</dt>
              <dd>{item.stack}</dd>
            </div>
          </dl>
          {children ? <div className="mt-5 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        <div className="mx-auto w-full max-w-lg">
          {item.visual === "callin" && !item.ready ? (
            <LiveCall />
          ) : (
            <MockVisual kind={item.visual} src={item.img} alt={`${item.name}: ${item.line}`} ready={item.ready} />
          )}
        </div>
      </div>
    </article>
  );
}
