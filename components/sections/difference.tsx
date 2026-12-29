"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";

const loose = [
  { title: "Advertising", note: "Clicks come in.", shift: "0%" },
  { title: "Inquiry", note: "It lands in someone's inbox.", shift: "26%" },
  { title: "Manual response", note: "When there's a free minute.", shift: "8%" },
  { title: "Uncertain follow-up", note: "If somebody remembers.", shift: "30%" },
  { title: "Lost opportunities", note: "Some never hear back.", shift: "16%" },
];
const joined = [
  { title: "Advertising", note: "Google and Meta campaigns" },
  { title: "Inquiry capture", note: "A dedicated landing page" },
  { title: "AI engagement", note: "First reply and project details" },
  { title: "Automated follow-up", note: "Texts and emails on schedule" },
  { title: "Inspection scheduling", note: "Straight to your calendar" },
];

/** The same five steps twice: loose slips of paper on the left, one continuous sheet on the right. */
export function Difference() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount: 0.35 });
  return (
    <section id="why-roof-engine" aria-labelledby="why-title">
      <div className="shell pt-[clamp(5rem,9vw,8rem)] pb-12 lg:pb-16">
        <h2 id="why-title" className="h2 max-w-[14em]">
          Don&apos;t Pay for Marketing That Stops at the Lead.
        </h2>
      </div>
      <div ref={ref} className="grid lg:grid-cols-2">
        <div className="gutter-l overflow-hidden bg-stone py-12 max-lg:pr-5 lg:py-16 lg:pr-16 lg:pl-[max(clamp(1.25rem,4vw,3.5rem),calc(100%-42rem))]">
          <h3 className="h3">Traditional Marketing</h3>
          <ol className="mt-8 lg:mt-10">
            {loose.map((s, i) => (
              <li key={s.title} className="relative lg:h-[6.5rem]" style={{ paddingLeft: s.shift }}>
                {i > 0 && (
                  <span aria-hidden className="absolute -top-[1.9rem] h-7 border-l-2 border-dotted border-forest max-lg:hidden" style={{ left: `calc(${s.shift} + 1.25rem)` }} />
                )}
                <div className={`w-full max-w-[17rem] border border-forest/30 bg-ivory px-5 py-3.5 transition-[translate] duration-1000 ease-out max-lg:mb-3 ${on ? "" : i % 2 ? "translate-x-10" : "-translate-x-6"}`}>
                  <p className={`font-display text-lg leading-tight font-medium tracking-tight ${i === 4 ? "line-through decoration-terra decoration-2" : ""}`}>{s.title}</p>
                  <p className="mt-1 text-[14px]">{s.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-sage py-12 pl-5 max-lg:pr-5 sm:max-lg:pl-[4vw] lg:py-16 lg:pr-[max(clamp(1.25rem,4vw,3.5rem),calc(100%-42rem))] lg:pl-16">
          <h3 className="h3">Roof Engine AI</h3>
          <ol className="relative mt-8 bg-paper lg:mt-10">
            <span aria-hidden className={`absolute inset-y-0 left-0 w-1.5 origin-top bg-terra transition-transform duration-[2200ms] ease-in-out ${on ? "" : "scale-y-0"}`} />
            {joined.map((s, i) => (
              <li key={s.title} className="grid items-center gap-x-6 border-b border-forest/20 py-4 pr-5 pl-8 last:border-b-0 sm:grid-cols-[1fr_1fr] lg:h-[6.5rem] lg:py-0 lg:pl-10">
                <p className="font-display text-xl leading-tight font-medium tracking-tight">{s.title}</p>
                <p className={`text-[15px] text-moss transition-[opacity,translate] duration-700 max-sm:mt-1 ${on ? "" : "translate-x-3 opacity-0"}`} style={{ transitionDelay: on ? `${i * 400}ms` : "0ms" }}>
                  {s.note}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
