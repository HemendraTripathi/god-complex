import type { ReactNode } from "react";
import MockVisual from "@/components/MockVisual";
import ScrollScene from "@/components/ScrollScene";
import type { WorkItem } from "@/lib/content";

const TONES: Record<WorkItem["name"], { ground: string; quiet: string; /** Covers the hairline where the chapter behind shows. */ seam: string }> = {
  "Callin.io": { ground: "bg-paper", seam: "", quiet: "text-steel" },
  Readwith: { ground: "on-dark bg-coal text-paper", seam: "shadow-[0_2px_0_var(--color-coal)]", quiet: "text-paper/65" },
};

/** One project, one screen, composed like the opening: name, object, one sentence. */
export default function Chapter({ item, children }: { item: WorkItem; children?: ReactNode }) {
  const tone = TONES[item.name];
  const visual = (
    <div className="relative mt-12 flex justify-center lg:absolute lg:inset-x-0 lg:top-[calc(17vw+8px)] lg:mt-0">
      <div aria-hidden="true" className="chapter-disc absolute left-[54%] top-[8%] aspect-square w-[min(92vw,560px)] -translate-x-1/2 rounded-full bg-org lg:top-[4svh] lg:w-[min(46vw,66svh)]" />
      <div className="chapter-object relative min-[1700px]:[zoom:1.3]">
        <MockVisual name={item.name} />
      </div>
    </div>
  );
  return (
    <>
      <article className={`chapter relative overflow-hidden max-lg:flex max-lg:flex-col lg:h-svh lg:min-h-[680px] ${tone.ground} ${tone.seam}`}>
        <h3 className="display relative whitespace-nowrap px-5 pt-10 text-[17vw] !leading-[0.86] sm:px-8 lg:pt-9 lg:text-center lg:text-[17vw]">
          {item.name}
        </h3>

        <p className="title relative px-5 pt-5 text-[clamp(23px,2.25vw,36px)] !leading-[1.12] sm:px-8 lg:absolute lg:bottom-10 lg:left-0 lg:w-[31vw] lg:pt-0">
          {item.line}
          {children ? <span className="mt-6 flex flex-wrap gap-2 max-sm:[&_.btn]:px-4 sm:gap-2.5">{children}</span> : null}
        </p>

        <ScrollScene scene={item.name === "Readwith" ? "book" : "phone"}>{visual}</ScrollScene>

        <dl className={`relative space-y-4 px-5 pb-8 pt-4 text-[17px] leading-snug sm:px-8 lg:absolute lg:bottom-10 lg:right-8 lg:w-[23vw] lg:p-0 lg:text-[16px] ${tone.ground}`}>
          {item.facts.map(([k, v]) => (
            <div key={k}>
              <dt className={tone.quiet}>{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </article>
      {/* Same ground, so nothing shows below when a phone's address bar slides away. */}
      <div aria-hidden="true" className={`chapter-hold ${tone.ground}`} />
    </>
  );
}
