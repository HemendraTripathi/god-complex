"use client";

import { useEffect, useRef, useState } from "react";
import type { OrbMood } from "@/lib/orb-scene";

/**
 * The agent's presence: a living orange sphere. It fills its (square) parent,
 * and is a plain orange disc until 3D is ready or where it can't run.
 */
export default function VoiceOrb({
  mood,
  level,
}: {
  mood: OrbMood;
  /** The real voice, 0 to 1; null when there is none to follow. */
  level?: () => number | null;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const moodNow = useRef(mood);
  const levelNow = useRef(level);
  const still = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    moodNow.current = mood;
    still.current?.();
  }, [mood]);

  useEffect(() => {
    levelNow.current = level;
  });

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      const { createOrbScene } = await import("@/lib/orb-scene");
      if (cancelled) return;
      let orb: ReturnType<typeof createOrbScene>;
      try {
        orb = createOrbScene(cv);
      } catch {
        return; // No WebGL: the disc stays.
      }
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let raf = 0;
      let last = 0;
      let x = 0;
      let y = 0;

      const draw = (now: number) => {
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
        last = now;
        orb.render(moodNow.current, now / 1000, dt, x, y, levelNow.current?.() ?? null);
      };
      const loop = (now: number) => {
        draw(now);
        raf = requestAnimationFrame(loop);
      };
      const frozen = () => orb.render(moodNow.current, 0.4, 0, 0, 0);
      if (calm) still.current = frozen;

      // Resizing clears the canvas, so draw again in the same frame.
      const ro = new ResizeObserver(() => {
        orb.resize(cv.clientWidth);
        if (calm) frozen();
        else draw(performance.now());
      });
      ro.observe(cv);

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const reach = (d: number) => Math.max(-1, Math.min(1, d / 500));
        x = reach(e.clientX - r.left - r.width / 2);
        y = reach(e.clientY - r.top - r.height / 2);
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const seen = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(raf);
        last = 0;
        if (e.isIntersecting && !calm) raf = requestAnimationFrame(loop);
      });
      seen.observe(el);
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        seen.disconnect();
        window.removeEventListener("pointermove", onMove);
        still.current = null;
        orb.dispose();
      };
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        start().catch(() => {});
      },
      { rootMargin: "150% 0px" },
    );
    near.observe(el);
    return () => {
      cancelled = true;
      near.disconnect();
      cleanup();
    };
  }, []);

  return (
    <span ref={box} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className={`absolute inset-0 rounded-full bg-org ${ready ? "opacity-0" : ""}`} />
      <canvas
        ref={canvas}
        className={`absolute -inset-[30%] h-[160%] w-[160%] ${ready ? "" : "opacity-0"}`}
      />
    </span>
  );
}
