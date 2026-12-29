"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FORM_HREF, nav } from "@/lib/site";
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
    <header className={`sticky top-0 z-50 border-b bg-white transition-[border-color,box-shadow] duration-300 ${scrolled || open ? "border-line shadow-[0_4px_20px_-12px_rgb(8_26_54/0.25)]" : "border-transparent"}`}>
      <div className="shell flex h-18 items-center justify-between">
        <Logo />
        <div className="flex items-center gap-2 lg:gap-5">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="flex min-h-11 items-center rounded-lg px-4 text-[15px] font-medium transition-colors hover:bg-surface">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={FORM_HREF} data-cta="header" className="btn min-h-11 px-5 text-[15px] max-sm:hidden">
            {CTA_LABEL}
          </a>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="-mr-2.5 grid size-11 place-items-center rounded-lg lg:hidden">
            <span aria-hidden className="relative block h-2.5 w-5.5">
              <span className={`absolute inset-x-0 top-0 h-0.5 rounded-full bg-navy transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-navy transition-transform duration-300 ${open ? "-translate-y-1 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full overflow-hidden bg-white lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease }}
          >
            <nav aria-label="Mobile" className="shell flex min-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto pt-6 pb-8">
              <ul>
                {nav.map((item) => (
                  <li key={item.href} className="border-b border-line">
                    <a href={item.href} onClick={() => setOpen(false)} className="flex min-h-16 items-center text-2xl font-bold tracking-tight">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <Cta location="mobile_menu" className="mt-auto w-full" onClick={() => setOpen(false)}>
                {CTA_LABEL}
              </Cta>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
