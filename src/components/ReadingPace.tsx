"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CHAPTERS, DARCY } from "@/lib/readwith-story";

/** Drag how far you've read; the answer only draws on the chapters behind you. */
export default function ReadingPace() {
  const [chapter, setChapter] = useState(8);
  const answer = DARCY.findLast((a) => a.from <= chapter) ?? DARCY[0]!;

  return (
    <div className="mt-12">
      <p className="text-[17px] font-medium">You ask: what do you make of Mr. Darcy?</p>
      <div className="mt-4 grid" aria-live="polite">
        {/* every answer holds the space, so the slider never moves */}
        {DARCY.map((a) => (
          <p
            key={a.from}
            aria-hidden="true"
            className="display invisible col-start-1 row-start-1 max-w-5xl text-[clamp(30px,3.9vw,60px)] !leading-[1.08]"
          >
            {a.says}
          </p>
        ))}
        <AnimatePresence initial={false}>
          <motion.p
            key={answer.from}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="display col-start-1 row-start-1 max-w-5xl text-[clamp(30px,3.9vw,60px)] !leading-[1.08]"
          >
            {answer.says}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="relative mt-9 rounded-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-8 has-[:focus-visible]:outline-ink">
        <div className="flex h-24 items-end gap-[2px] sm:h-28 sm:gap-1" aria-hidden="true">
          {Array.from({ length: CHAPTERS }, (_, i) => (
            <span
              key={i}
              className={`flex-1 rounded-[1px] transition-[height,background-color] duration-300 ease-[var(--ease-smooth)] ${
                i + 1 === chapter ? "h-full bg-paper" : i < chapter ? "h-3/4 bg-ink" : "h-3/4 bg-ink/20"
              }`}
            />
          ))}
        </div>
        <input
          type="range"
          min={1}
          max={CHAPTERS}
          value={chapter}
          onChange={(e) => setChapter(Number(e.target.value))}
          aria-label="How far you've read"
          aria-valuetext={`Chapter ${chapter} of ${CHAPTERS}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <p className="title text-[20px] tabular-nums">
          You&apos;re on chapter {chapter} of {CHAPTERS}. Drag to read on.
        </p>
        <p className="text-[16px]">Scripted from Pride and Prejudice. Yes, it spoils it.</p>
      </div>
    </div>
  );
}
