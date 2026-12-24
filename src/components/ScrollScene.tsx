"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

const SCENES = {
  book: {
    load: () => import("@/lib/book-scene").then((m) => m.createBookScene),
    label:
      "A pop-up book opening. An orange sun and paper hills stand up from its pages, with someone reading on a hill. One bubble asks: Why does she leave? The other answers: She's afraid he'll ask her to stay.",
  },
  phone: {
    load: () => import("@/lib/phone-scene").then((m) => m.createPhoneScene),
    label:
      "A phone coming apart into five layers. The call: a caller asks to see a doctor this week and the agent offers Thursday at 2:40. The voice: moving sound bars. The model: a small one for simple turns, a large one for hard turns. The bill: every call metered. The line: phone and web calls.",
  },
};

/** Share of the scene that may play per second on a phone. */
const TOP_SPEED = 0.4;

/**
 * A 3D scene inside a chapter, driven by the scroll. `children` is the still
 * picture, shown until the scene is ready and wherever 3D can't run.
 */
export default function ScrollScene({ scene, children }: { scene: keyof typeof SCENES; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const article = el?.closest("article");
    const hold = article?.nextElementSibling;
    if (!el || !cv || !article || !hold) return;

    // Where a chapter taller than the screen stops: see .chapter in globals.css.
    const measure = new ResizeObserver(() => {
      article.style.setProperty("--chapter-height", `${article.offsetHeight}px`);
    });
    measure.observe(article);

    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      const [create] = await Promise.all([SCENES[scene].load(), document.fonts.ready]);
      if (cancelled) return;
      let view: ReturnType<typeof create>;
      try {
        view = create(cv, getComputedStyle(document.body).fontFamily);
      } catch {
        return; // No WebGL: the picture stays.
      }

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const roomy = window.matchMedia("(min-width: 1024px)");
      let raf = 0;
      let shown = -1;
      let tx = 0;
      let ty = 0;
      let mx = 0;
      let my = 0;
      let sharp = true;
      let last = 0;
      let slow = 0;
      let stop = 0;

      /** 0 as the chapter arrives, 1 with a little of its stay left to look at it. */
      const progress = () => {
        const vh = window.innerHeight;
        const stay = hold.getBoundingClientRect();
        if (stay.height > 0) {
          const top = stay.top - article.offsetHeight;
          return (stop + vh * 0.3 - top) / (vh * 0.3 + stay.height - vh * 0.35);
        }
        const r = el.getBoundingClientRect();
        return (vh * 0.8 - r.top) / (vh * 0.8 - Math.max(0, vh - r.height) * 0.5);
      };

      const frame = (now: number) => {
        const target = Math.min(1, Math.max(0, progress()));
        const dt = Math.min(50, last ? now - last : 16);
        // Eased by time, not by frame, so it moves the same at 30 or 120 a second.
        const step = (target - shown) * (1 - Math.exp(-dt / 110));
        // One flick of a thumb covers the whole scene, so phones also get a top speed.
        const most = roomy.matches ? 1 : (dt / 1000) * TOP_SPEED;
        shown = shown < 0 ? target : shown + Math.min(most, Math.max(-most, step));
        mx += (tx - mx) * 0.06;
        my += (ty - my) * 0.06;
        // Half a second of dropped frames, and it draws fewer pixels instead.
        // Resizing clears the canvas, so this comes before the draw.
        slow = last && now - last > 28 ? slow + 1 : Math.max(0, slow - 1);
        last = now;
        if (sharp && slow > 20) {
          sharp = false;
          size();
        }
        view.render(shown, mx, my, now / 1000);
        raf = requestAnimationFrame(frame);
      };

      const size = () => {
        stop = parseFloat(getComputedStyle(article).top) || 0;
        view.resize(el.clientWidth, el.clientHeight, roomy.matches, sharp);
        if (still) view.render(1, 0, 0, 0);
        else if (shown >= 0) view.render(shown, mx, my, last / 1000);
      };
      const ro = new ResizeObserver(size);
      ro.observe(el);
      ro.observe(article);
      size();

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        tx = (e.clientX / window.innerWidth) * 2 - 1;
        ty = (e.clientY / window.innerHeight) * 2 - 1;
      };

      // Draw only while the scene is on screen.
      const seen = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(raf);
        if (e.isIntersecting && !still) {
          shown = -1;
          last = 0;
          raf = requestAnimationFrame(frame);
        }
      });
      seen.observe(el);
      window.addEventListener("pointermove", onMove, { passive: true });
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        seen.disconnect();
        window.removeEventListener("pointermove", onMove);
        view.dispose();
      };
    };

    // Fetch the 3D code a couple of screens before it is needed.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        start().catch(() => {});
      },
      { rootMargin: "200% 0px" },
    );
    near.observe(article);

    return () => {
      cancelled = true;
      measure.disconnect();
      near.disconnect();
      cleanup();
    };
  }, [scene]);

  return (
    <>
      <div className={ready ? "hidden" : "contents"}>{children}</div>
      <div
        ref={box}
        className={`pointer-events-none w-full lg:absolute lg:inset-0 ${ready ? "relative min-h-[min(72vw,78svh)] max-lg:flex-1 max-lg:basis-0" : "absolute inset-0 opacity-0"} lg:h-full lg:max-h-none`}
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label={SCENES[scene].label}
          // Not quite 1: when a later section slides over an untransformed WebGL
          // canvas, Chromium hides the covered height from the wrong end.
          className="absolute inset-0 h-full w-full scale-[1.0001]"
        />
      </div>
    </>
  );
}
