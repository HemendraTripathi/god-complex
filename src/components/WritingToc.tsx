"use client";

import { useEffect, useState } from "react";
import type { WritingTocItem } from "@/lib/writing";

function readingMarker() {
  // Activate a section once its heading reaches the upper reading band
  // (below sticky nav, roughly top third of the viewport).
  return Math.max(180, Math.min(360, window.innerHeight * 0.32));
}

export default function WritingToc({ items }: { items: WritingTocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length < 2) return;

    const updateActive = () => {
      const lastId = items[items.length - 1]?.id ?? "";
      const doc = document.documentElement;
      const atBottom =
        window.scrollY + window.innerHeight >= doc.scrollHeight - 24;

      if (atBottom && lastId) {
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const marker = readingMarker();
      let current = items[0]?.id ?? "";

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = item.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav aria-label="On this page" className="writing-toc">
      <p className="px-4 text-[15px] text-steel">On this page</p>
      <ol className="mt-2">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={`block rounded-2xl px-4 py-2.5 text-[15px] font-medium leading-snug transition-colors duration-300 ${
                  active ? "bg-mint" : "hover:bg-ink/6"
                }`}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
