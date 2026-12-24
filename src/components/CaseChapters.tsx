"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import ApproachBento from "@/components/ApproachBento";
import ArchitectureFlow from "@/components/ArchitectureFlow";
import { CALLIN_CASE, CASE_STUDY_STACK } from "@/lib/callin-case";
import { CASE, LINKS } from "@/lib/content";

const CHAPTERS = [
  ["problem", "Problem"],
  ["approach", "Approach"],
  ["voice-stack", "Voice stack"],
  ["outcome", "Outcome"],
] as const;

function Prose({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-3xl text-[18px] leading-[1.7] first:mt-0">{children}</p>;
}

export default function CaseChapters() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let next = 0;
      refs.current.forEach((node, i) => {
        if (node && node.getBoundingClientRect().top <= line) next = i;
      });
      setActive(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const chapter = (i: number, children: ReactNode) => {
    const [id, label] = CHAPTERS[i]!;
    return (
      <section
        id={id}
        ref={(node) => {
          refs.current[i] = node;
        }}
        className="scroll-mt-32"
      >
        <h2 className="display mb-8 text-[clamp(34px,5vw,60px)]">{label}</h2>
        {children}
      </section>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
      <p className="title max-w-4xl text-[clamp(22px,2.4vw,30px)] !leading-[1.4]">
        {CALLIN_CASE.lede}
      </p>

      <div className="mt-20 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
        <nav
          aria-label="Case study chapters"
          className="sticky top-32 hidden self-start lg:block"
        >
          <ol>
            {CHAPTERS.map(([id, label], i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={i === active ? "location" : undefined}
                  className="relative block rounded-full px-5 py-2.5 text-[16px] font-medium"
                >
                  {i === active ? (
                    <motion.span
                      layoutId="chapter-pill"
                      className="absolute inset-0 rounded-full bg-mint"
                      transition={{ type: "spring", stiffness: 380, damping: 36 }}
                    />
                  ) : null}
                  <span className="relative">{label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-28">
          {chapter(
            0,
            <>
              <Prose>{CALLIN_CASE.context}</Prose>
              <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5 text-[18px] marker:text-accent">
                {CASE.problem.map((line) => (
                  <li key={line} className="pl-1">
                    {line}
                  </li>
                ))}
              </ul>
            </>,
          )}

          {chapter(
            1,
            <>
              <Prose>{CALLIN_CASE.product[0]}</Prose>
              <Prose>
                The builder, the campaign tools, and the numbers are the product
                they click. Under that, every call still follows the same path:
                telephony in, orchestrator, models, voice out, and post-call
                analytics. I am not dropping a fake screenshot of the builder.
                You can see the product at{" "}
                <a
                  href={LINKS.callin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  callin.io
                </a>
                . This page is the system under it.
              </Prose>
              <div className="mt-10">
                <ApproachBento />
              </div>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                {CASE_STUDY_STACK.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </>,
          )}

          {chapter(
            2,
            <>
              {CALLIN_CASE.architecture.map((p) => (
                <Prose key={p}>{p}</Prose>
              ))}
              <div className="mt-12">
                <ArchitectureFlow />
              </div>
            </>,
          )}

          {chapter(
            3,
            <>
              <Prose>{CALLIN_CASE.storiesIntro}</Prose>
              <div className="mt-8 space-y-4">
                {CALLIN_CASE.stories.map((story) => (
                  <section key={story.idx} className="card reveal p-7 sm:p-9">
                    <h3 className="title text-[clamp(23px,2.4vw,30px)]">{story.title}</h3>
                    <dl className="mt-6 grid gap-6 md:grid-cols-3">
                      {story.body.map((p, i) => (
                        <div key={p}>
                          <dt className="font-semibold text-accent">
                            {["Problem", "Decision", "Outcome"][i]}
                          </dt>
                          <dd className="mt-1">{p}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
              <div className="mt-14">
                {[...CALLIN_CASE.results, CALLIN_CASE.next].map((p) => (
                  <Prose key={p}>{p}</Prose>
                ))}
              </div>
            </>,
          )}
        </div>
      </div>
    </div>
  );
}
