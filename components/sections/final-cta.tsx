"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Cta } from "../ui/cta";
import { pipeline } from "../ui/product";

/* Tick at which each lead leaves the inbox. After that it moves one column per tick. */
const runners = [
  { name: "Dana", last: "W.", job: "Storm damage", from: 0 },
  { name: "Marcus", last: "H.", job: "Leak repair", from: 2 },
  { name: "Priya", last: "N.", job: "Replacement", from: 1 },
  { name: "Tom", last: "O.", job: "Flashing", from: 4 },
];
const END = 9;

/** Leads cross a board from inquiry to inspection, one column at a time. */
export function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(3);

  useEffect(() => {
    if (!visible || reduced) return;
    const t = setTimeout(() => setTick((n) => (n + 1) % (END + 2)), tick >= END ? 2600 : 1300);
    return () => clearTimeout(t);
  }, [visible, reduced, tick]);

  return (
    <section aria-labelledby="final-title" className="on-dark overflow-hidden">
      <div ref={ref} role="img" aria-label="Sample lead board. Homeowner inquiries move column by column from inquiry to scheduled inspection.">
        <div aria-hidden className="shell">
          <div className="grid grid-cols-5 border-b border-ivory/25">
            {pipeline.map((p) => (
              <span key={p} className="meta truncate border-ivory/15 py-4 text-ivory/75 not-first:border-l not-first:pl-1 max-sm:text-[11px] sm:not-first:pl-4">
                {p}
              </span>
            ))}
          </div>
          <div className="relative py-5">
            <div className="absolute inset-0 grid grid-cols-5">
              {pipeline.map((p, i) => (
                <span key={p} className={`border-ivory/15 not-first:border-l ${i === 4 ? "bg-pine" : ""}`} />
              ))}
            </div>
            {runners.map((r) => {
              const at = Math.min(4, Math.max(0, tick - r.from));
              return (
                <div key={r.name} className="relative h-14">
                  <div className={`absolute inset-y-1 w-1/5 p-px transition-[left,opacity] duration-700 ease-out sm:px-1.5 ${tick > END ? "opacity-0" : ""}`} style={{ left: `${at * 20}%` }}>
                    <div className={`flex h-full flex-col justify-center overflow-hidden px-2 transition-colors duration-500 sm:px-3 ${at === 4 ? "bg-sage text-forest" : at === 0 ? "border border-ivory/50" : "bg-ivory text-forest"}`}>
                      <span className="truncate text-[12px] leading-tight font-semibold sm:text-[14px]">
                        {r.name} <span className="max-sm:hidden">{r.last}</span>
                      </span>
                      <span className="truncate text-[13px] leading-tight max-sm:hidden">{r.job}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="shell border-t border-ivory/25 pt-14 pb-20 lg:pt-20 lg:pb-28">
        <h2 id="final-title" className="max-w-[17em] font-display text-[clamp(2.125rem,1.3rem+3vw,4rem)] leading-[1.02] font-light tracking-[-0.045em] text-balance">
          Your Next Roofing Customer Could Already Be in Your Inbox.
        </h2>
        <div className="mt-9 flex flex-wrap items-center gap-x-12 gap-y-7 lg:mt-12">
          <Cta location="final" className="max-sm:w-full" />
          <p className="lede max-w-md text-ivory/75">Give every inquiry a better chance with faster engagement and consistent follow-up.</p>
        </div>
      </div>
    </section>
  );
}
