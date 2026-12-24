"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Eases wheel and trackpad scrolling. Touch keeps the phone's own scrolling,
 * and anyone who asks for reduced motion keeps the browser's.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      // An open menu or image locks the page by hiding the body's overflow.
      virtualScroll: () => document.body.style.overflow !== "hidden",
    });

    // Glide to sections on this page. Runs before Next's Link, which then
    // sees the click as handled; its own onClick still fires.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a?.hash || a.target === "_blank" || a.classList.contains("skip-link")) return;
      if (a.origin !== location.origin || a.pathname !== location.pathname) return;
      const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!target) return;

      e.preventDefault();
      if (a.hash !== location.hash) history.pushState(null, "", a.hash);
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      // Start once the click has settled, so a closing menu has unlocked the page.
      requestAnimationFrame(() => lenis.scrollTo(target, { duration: 1.2 }));
    };
    document.addEventListener("click", onClick, true);

    // Back and forward restore a position; leftover momentum must not move it.
    const halt = () => {
      lenis.stop();
      lenis.start();
    };
    window.addEventListener("popstate", halt);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", halt);
      lenis.destroy();
    };
  }, []);

  return null;
}
