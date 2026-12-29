"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Cta } from "../ui/cta";
import { Avatar, pipeline } from "../ui/product";

/* Tick at which each lead arrives. After that it moves one stage per tick. */
const runners = [
  { name: "Dana Whitfield", from: 0 },
  { name: "Priya Nair", from: 1 },
  { name: "Marcus Hale", from: 3 },
  { name: "Tom Okafor", from: 4 },
];
const END = 8;

export function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(4);

  useEffect(() => {
    if (!visible || reduced) return;
    const t = setTimeout(() => setTick((n) => (n + 1) % (END + 1)), tick === END ? 2600 : 1300);
    return () => clearTimeout(t);
  }, [visible, reduced, tick]);

  return (
    <section aria-labelledby="final-title" className="pb-[clamp(4rem,7.5vw,7rem)]">
      <div className="shell">
        <div className="on-dark grid items-center gap-10 overflow-hidden rounded-3xl bg-blue p-5 py-7 sm:p-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14 lg:p-14">
          <div>
            <h2 id="final-title" className="h2">
              Your Next Roofing Customer Could Already Be in Your Inbox.
            </h2>
            <p className="lede mt-4 max-w-md text-white/85">Answer faster. Follow up every time.</p>
            <Cta location="final" className="btn-white mt-7 max-sm:w-full" />
          </div>

          <div ref={ref} role="img" aria-label="Sample leads moving stage by stage from inquiry to booked inspection." className="space-y-2.5">
            {runners.map((r) => {
              const at = Math.min(4, Math.max(0, tick - r.from));
              return (
                <div key={r.name} aria-hidden className="flex items-center gap-3.5 rounded-xl bg-white px-4 py-3 text-navy">
                  <Avatar name={r.name} className="size-9 text-[12px]" />
                  <span className="min-w-0 flex-1">
                    <span className="flex justify-between gap-3 text-[14px]">
                      <span className="truncate font-semibold">{r.name}</span>
                      <span key={at} className={`shrink-0 animate-rise font-medium ${at === 4 ? "text-blue" : "text-body"}`}>
                        {at === 4 ? "Booked" : pipeline[at]}
                      </span>
                    </span>
                    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-surface">
                      <span className="block h-full origin-left rounded-full bg-bright transition-transform duration-700 ease-out" style={{ transform: `scaleX(${(at + 1) / 5})` }} />
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
