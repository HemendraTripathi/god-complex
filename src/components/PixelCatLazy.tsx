"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Cat = dynamic(() => import("@/components/PixelCat"), { ssr: false });

/** The cat's own strip above the footer. It only loads and runs while in view. */
export default function PixelCatLazy() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShow(Boolean(entry?.isIntersecting)),
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-[90px]">
      {show ? <Cat /> : null}
    </div>
  );
}
