"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Readwith as a pop-up book that opens with the scroll. `children` is the
 * still picture, shown until the book is ready and wherever 3D can't run.
 */
export default function PopUpBook({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const article = el?.closest("article");
    const hold = article?.nextElementSibling;
    if (!el || !cv || !article || !hold) return;

    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      const [{ createBookScene }] = await Promise.all([import("@/lib/book-scene"), document.fonts.ready]);
      if (cancelled) return;
      let book: ReturnType<typeof createBookScene>;
      try {
        book = createBookScene(cv, getComputedStyle(document.body).fontFamily);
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

      /** 0 as the book arrives, 1 with a little of its stay left to look at it. */
      const progress = () => {
        const vh = window.innerHeight;
        const stay = hold.getBoundingClientRect();
        if (stay.height > 0) {
          const top = stay.top - article.offsetHeight;
          return (vh * 0.3 - top) / (vh * 0.3 + stay.height - vh * 0.35);
        }
        const r = el.getBoundingClientRect();
        return (vh * 0.8 - r.top) / (vh * 0.8 - Math.max(0, vh - r.height) * 0.5);
      };

      const frame = (now: number) => {
        const target = Math.min(1, Math.max(0, progress()));
        shown = shown < 0 ? target : shown + (target - shown) * 0.14;
        mx += (tx - mx) * 0.06;
        my += (ty - my) * 0.06;
        book.render(shown, mx, my, now / 1000);
        // Half a second of dropped frames, and it draws fewer pixels instead.
        slow = last && now - last > 28 ? slow + 1 : Math.max(0, slow - 1);
        last = now;
        if (sharp && slow > 20) {
          sharp = false;
          size();
        }
        raf = requestAnimationFrame(frame);
      };

      const size = () => {
        book.resize(el.clientWidth, el.clientHeight, roomy.matches, sharp);
        if (still) book.render(1, 0, 0, 0);
      };
      const ro = new ResizeObserver(size);
      ro.observe(el);
      size();

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        tx = (e.clientX / window.innerWidth) * 2 - 1;
        ty = (e.clientY / window.innerHeight) * 2 - 1;
      };

      // Draw only while the book is on screen.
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
        book.dispose();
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
      near.disconnect();
      cleanup();
    };
  }, []);

  return (
    <>
      <div className={ready ? "hidden" : "contents"}>{children}</div>
      <div
        ref={box}
        className={`pointer-events-none w-full lg:absolute lg:inset-0 ${ready ? "relative h-[104vw] max-h-[78svh]" : "absolute inset-0 opacity-0"} lg:h-full lg:max-h-none`}
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label="A pop-up book opening. An orange sun and paper hills stand up from its pages, with someone reading on a hill. One bubble asks: Why does she leave? The other answers: She's afraid he'll ask her to stay."
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </>
  );
}
