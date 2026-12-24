"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { LINKS, NAV } from "@/lib/content";

/**
 * `overDark`: the page opens on black, so the bar does too until you scroll.
 * There the opening already has a booking button, so the bar leaves its own out.
 * `nameInOpening`: the opening also carries his name, so the bar drops that too.
 */
export default function SiteNav({
  overDark = false,
  nameInOpening = false,
}: {
  overDark?: boolean;
  nameInOpening?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const dark = overDark && atTop && !open;
  const panelId = useId();
  const { scrollY } = useScroll();

  // Out of the way while reading down, back as soon as you scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    setAtTop(y < 80);
    const prev = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - prev) > 2) setHidden(y > prev && y > 120);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <nav
      aria-label="Primary"
      className={`fixed inset-x-0 top-0 z-40 ${dark ? "on-dark text-paper" : "bg-paper text-ink"} transition-transform duration-500 ease-smooth focus-within:translate-y-0 ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div>
        <div className="grid min-h-[60px] grid-cols-[1fr_auto] items-center gap-3 px-5 lg:grid-cols-[1fr_auto_1fr] py-2.5 sm:px-8">
          <Link
            href="/"
            prefetch={false}
            className={`title min-w-0 justify-self-start truncate text-[15px] sm:text-[18px] ${dark && nameInOpening ? "invisible" : ""}`}
            onClick={() => setOpen(false)}
          >
            Hemendra Tripathi
          </Link>

          <div
            className="hidden items-center lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="relative rounded-full px-4 py-2 text-[15px] font-medium"
                onMouseEnter={() => setHovered(href)}
                onFocus={() => setHovered(href)}
                onBlur={() => setHovered(null)}
              >
                {hovered === href ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-current opacity-10"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                ) : null}
                <span className="relative">{label}</span>
              </Link>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2 justify-self-end">
            <a
              href={LINKS.resume}
              download
              className={`btn btn-sm ${dark ? "btn-glass" : "btn-quiet"} !hidden sm:!inline-flex`}
            >
              Résumé
            </a>
            {dark ? null : (
              <a
                href={LINKS.calendar}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-primary max-sm:px-3.5"
              >
                Book 20 min
              </a>
            )}
            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${dark ? "bg-paper/15" : "bg-ink/7"}`}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-2.5 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${open ? "top-1 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          id={panelId}
          inert={!open}
          className={`grid transition-[grid-template-rows] duration-400 ease-smooth lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <ul className="overflow-hidden px-2 sm:px-5">
            {NAV.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="title flex min-h-13 items-center rounded-2xl px-3 text-[22px] hover:bg-ink/6"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pb-3">
              <a
                href={LINKS.resume}
                download
                className="title flex min-h-13 items-center rounded-2xl px-3 text-[22px] hover:bg-ink/6"
              >
                Résumé
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
