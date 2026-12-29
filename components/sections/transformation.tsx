"use client";

import { CalendarCheck } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../ui/motion";
import { Avatar, leads } from "../ui/product";

const stages = ["Inquiries", "Answered", "Follow-up", "Inspections"];
/* Sample week. Each source keeps its own band across the four stages. */
const sources = [
  { name: "Google Ads", counts: [14, 14, 9, 6], color: "#102a56" },
  { name: "Meta Ads", counts: [9, 9, 6, 4], color: "#3678e8" },
  { name: "Landing page", counts: [5, 5, 4, 2], color: "#9cc0f7" },
];
const total = (i: number) => sources.reduce((n, s) => n + s.counts[i], 0);
const booked = leads; // already in calendar order: Tuesday, Wednesday, Friday

/* Bands are stacked around the middle of a 1000 x 300 drawing and hold their width across the middle of each column. */
const H = 300;
const UNIT = 8.6;
const GAP = 8;
const bands = sources.map((s, si) => {
  const edge = (i: number) => {
    const height = total(i) * UNIT + GAP * (sources.length - 1);
    const y = (H - height) / 2 + sources.slice(0, si).reduce((n, p) => n + p.counts[i] * UNIT + GAP, 0);
    return [y, y + s.counts[i] * UNIT];
  };
  const x = (i: number) => [i * 250 + (i ? 70 : 0), i * 250 + (i === 3 ? 250 : 180)];
  let top = `M0 ${edge(0)[0]}`;
  let back = "";
  for (let i = 0; i < 4; i++) {
    const [y0, y1] = edge(i);
    const [a, b] = x(i);
    top += `H${b}`;
    if (i < 3) {
      const c = x(i + 1)[0];
      const [n0, n1] = edge(i + 1);
      const mid = (b + c) / 2;
      top += `C${mid} ${y0} ${mid} ${n0} ${c} ${n0}`;
      back = `C${mid} ${n1} ${mid} ${y1} ${b} ${y1}H${a}${back}`;
    } else {
      top += `V${y1}H${a}`;
    }
  }
  return `${top}${back}Z`;
});

/** A week of sample inquiries as one flow. Picking a source isolates its band and its counts. */
export function Transformation() {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <section aria-labelledby="better-title" className="section-y bg-mist">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
          <h2 id="better-title" className="h2">
            Make Every Roofing Inquiry Count.
          </h2>
          <p className="lede max-w-sm text-body">See where every lead stands, from first inquiry to booked inspection.</p>
        </Reveal>

        <Reveal className="panel mt-10 overflow-hidden shadow-float lg:mt-12">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line px-4 py-3.5 sm:px-6">
            <p className="font-semibold">
              This week <span className="ml-2 text-[13px] font-normal text-body">Sample data</span>
            </p>
            <div role="group" aria-label="Filter by lead source" className="flex flex-wrap gap-1 sm:ml-auto">
              {["All sources", ...sources.map((s) => s.name)].map((label, i) => {
                const on = pick === (i ? i - 1 : null);
                return (
                  <button key={label} type="button" aria-pressed={on} onClick={() => setPick(i ? i - 1 : null)} className={`flex min-h-10 items-center gap-2 rounded-lg px-3 text-[14px] font-medium transition-colors ${on ? "bg-surface text-navy" : "text-body hover:bg-mist hover:text-navy"}`}>
                    {i > 0 && <span aria-hidden className="size-2.5 rounded-full" style={{ background: sources[i - 1].color }} />}
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_19rem]">
            <div>
              <dl className="grid grid-cols-4" aria-live="polite">
                {stages.map((s, i) => (
                  <div key={s} className={`flex flex-col-reverse justify-end border-line px-2 pt-5 not-first:border-l sm:px-6 ${i === 3 ? "bg-surface" : ""}`}>
                    <dt className="text-[12px] leading-tight tracking-tight text-body max-[359px]:text-[11px] sm:text-[14px]">{s}</dt>
                    <dd key={String(pick)} className="animate-rise text-[clamp(1.625rem,1.2rem+1.8vw,2.5rem)] leading-tight font-bold tracking-[-0.04em]">
                      {pick === null ? total(i) : sources[pick].counts[i]}
                    </dd>
                  </div>
                ))}
              </dl>
              <div aria-hidden className="relative h-52 sm:h-64 lg:h-72">
                <div className="absolute inset-0 grid grid-cols-4">
                  {stages.map((s, i) => (
                    <span key={s} className={`border-line not-first:border-l ${i === 3 ? "bg-surface" : ""}`} />
                  ))}
                </div>
                <svg viewBox={`0 0 1000 ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full">
                  {bands.map((d, i) => (
                    <path key={i} d={d} fill={sources[i].color} className="transition-opacity duration-300" opacity={pick === null || pick === i ? 1 : 0.12} />
                  ))}
                </svg>
              </div>
            </div>

            <div className="border-line p-4 max-lg:border-t sm:p-6 lg:border-l">
              <p className="flex items-center gap-2 font-semibold">
                <CalendarCheck className="size-[1.125rem] text-action" aria-hidden /> Next inspections
              </p>
              <ul className="mt-3">
                {booked.map((b, i) => (
                  <li key={b.name} className="flex items-center gap-3 border-b border-line py-3.5 last:border-b-0">
                    <span className="relative">
                      <Avatar name={b.name} className="size-10 text-[13px]" />
                      {i === 0 && <span aria-hidden className="absolute top-0 right-0 size-3 rounded-full border-2 border-white bg-orange" />}
                    </span>
                    <p className="min-w-0 text-[13px] leading-snug text-body">
                      <span className="block truncate text-[15px] font-semibold text-navy">{b.name}</span>
                      {b.job}
                      <span className="block font-medium text-blue">{b.slot}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
