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
    <header className={`sticky top-0 z-50 border-b bg-ivory transition-colors duration-300 ${scrolled || open ? "border-forest/20" : "border-transparent"}`}>
      <div className="gutter-l flex h-18 items-stretch justify-between">
        <span className="flex items-center">
          <Logo />
        </span>
        <div className="flex items-stretch">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex h-full">
              {nav.map((item) => (
                <li key={item.href} className="flex">
                  <a href={item.href} className="group flex items-center px-6 text-[15px] font-medium xl:px-8">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[0_100%] bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={FORM_HREF} data-cta="header" className="on-dark flex items-center gap-3 px-7 text-[15px] font-semibold transition-colors hover:bg-pine max-sm:hidden xl:px-10">
            <span aria-hidden className="size-2 bg-terra" />
            {CTA_LABEL}
          </a>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid w-18 place-items-center lg:hidden">
            <span aria-hidden className="relative block h-2.5 w-6">
              <span className={`absolute inset-x-0 top-0 h-px bg-forest transition-transform duration-300 ${open ? "translate-y-[4.5px] rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 h-px bg-forest transition-transform duration-300 ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="on-dark absolute inset-x-0 top-full overflow-hidden lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease }}
          >
            <nav aria-label="Mobile" className="shell flex min-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto pt-6 pb-8">
              <ul>
                {nav.map((item) => (
                  <li key={item.href} className="border-b border-ivory/20">
                    <a href={item.href} onClick={() => setOpen(false)} className="flex min-h-18 items-center font-display text-3xl tracking-tight">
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
