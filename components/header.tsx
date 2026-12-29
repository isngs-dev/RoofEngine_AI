"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { Cta } from "./ui/cta";
import { Logo } from "./ui/logo";
import { ease } from "./ui/motion";

const CTA_LABEL = "Get My Free Growth Plan";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white transition-[border-color,box-shadow] duration-300 ${scrolled || open ? "border-line shadow-[0_8px_24px_-18px_rgb(16_29_50/0.35)]" : "border-transparent"}`}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="relative inline-flex min-h-11 items-center text-[15px] font-medium after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-ember after:transition-transform after:duration-300 hover:after:scale-x-100">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Cta location="header" variant="btn btn-sm" arrow={false} className="max-sm:hidden!">
            {CTA_LABEL}
          </Cta>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="-mr-2.5 grid size-11 place-items-center lg:hidden"
          >
            <span aria-hidden className="relative block h-3.5 w-6">
              <span className={`absolute inset-x-0 top-0 h-0.5 bg-navy transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-navy transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full overflow-hidden border-b border-line bg-white shadow-panel lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease }}
          >
            <nav aria-label="Mobile" className="shell max-h-[calc(100dvh-4.5rem)] overflow-y-auto pt-2 pb-6">
              <ul>
                {nav.map((item, i) => (
                  <m.li key={item.href} className="border-b border-line" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease }}>
                    <a href={item.href} onClick={() => setOpen(false)} className="flex min-h-15 items-center font-display text-xl font-bold tracking-tight">
                      {item.label}
                    </a>
                  </m.li>
                ))}
              </ul>
              <Cta location="mobile_menu" className="mt-6 w-full" onClick={() => setOpen(false)}>
                {CTA_LABEL}
              </Cta>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
