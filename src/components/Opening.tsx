"use client";

import Image from "next/image";
import { useScroll, useSpring, useMotionValueEvent } from "motion/react";
import { useRef } from "react";
import { CASE, formatMetricValue, LINKS } from "@/lib/content";

/** The headline above them already says 500+ businesses, so these add to it. */
const RESULTS = [
  { value: "~9,700", label: "calls a month" },
  ...CASE.metrics.slice(1).map((m) => ({ value: formatMetricValue(m), label: m.label })),
];

/**
 * Who he is, then what he has done. Scrolling grows the disc behind the
 * portrait until it fills the screen and carries the story.
 * All motion hangs off --p; see "Opening scene" in globals.css.
 */
export default function Opening() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.4 });

  useMotionValueEvent(p, "change", (v) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--p", v.toFixed(4));
    // Faded-out links must not stay clickable or focusable.
    el.querySelectorAll<HTMLElement>(".opening-fade").forEach((n) => {
      n.style.visibility = v > 0.2 ? "hidden" : "";
    });
  });

  return (
    <header ref={ref} className="opening">
      <div className="opening-stage on-dark bg-coal text-paper">
        <div className="relative h-lvh min-h-[620px] lg:h-full">
          <div className="opening-disc" aria-hidden="true" />

          <h1 className="opening-fade relative px-5 pt-[84px] sm:px-8 lg:pt-[88px]">
            <span className="display block text-[16.8vw] !leading-[0.86] lg:whitespace-nowrap lg:text-center lg:text-[10.6vw]">
              Hemendra <span className="max-lg:block">Tripathi</span>
            </span>
            <span className="sr-only">, Founding Engineer and Technical Lead</span>
          </h1>

          <Image
            src="/images/hemendra-tripathi-hire-dark-cutout.webp"
            alt="Hemendra Tripathi in a dark suit and sunglasses, looking down"
            width={1048}
            height={1196}
            priority
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="opening-portrait"
          />

          <div className="opening-fade relative px-5 pt-5 sm:px-8 lg:absolute lg:bottom-10 lg:left-0 lg:w-[27vw] lg:pt-0">
            <p className="title max-w-[22ch] text-[clamp(23px,2.25vw,36px)] !leading-[1.12]">
              I build AI that{" "}
              <span className="whitespace-nowrap">people can talk to.</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 lg:mt-7">
              <a href="#work" className="btn btn-paper">
                See my work
              </a>
              <a
                href={LINKS.calendar}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass"
              >
                Book 20 min
              </a>
            </div>
          </div>

          <dl className="opening-fade absolute bottom-10 right-8 hidden w-[17vw] space-y-4 text-[16px] leading-snug lg:block">
            {[
              ["Founding Engineer", "Callin.io"],
              ["Founder", "Readwith"],
              ["Based in", "Udaipur, India. Fully remote."],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-paper/65">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="opening-story pointer-events-none text-ink flex flex-col justify-center gap-12 px-5 py-20 sm:px-8 lg:gap-20">
          <p className="display max-w-[19ch] text-[clamp(36px,6.1vw,104px)]">
            I helped take Callin.io from first commit to 500+ businesses. Now
            I&rsquo;m building Readwith, too.
          </p>
          <div>
            <h2 className="title mb-4 text-[clamp(18px,1.7vw,27px)]">At Callin.io</h2>
            <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-3">
              {RESULTS.map((m) => (
                <div key={m.label} className="flex items-baseline gap-4 border-t-2 border-ink pt-4 sm:block">
                  <dt className="order-2 text-[18px] font-medium first-letter:uppercase sm:mt-1">
                    {m.label}
                  </dt>
                  <dd className="display text-[clamp(38px,5vw,80px)]">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </header>
  );
}
