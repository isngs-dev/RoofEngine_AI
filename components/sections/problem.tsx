"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { CircleX, Clock, PhoneMissed, UserRoundPlus } from "lucide-react";
import { type CSSProperties, useRef, useState } from "react";
import { Reveal } from "../ui/motion";
import { Avatar, Pill, type Tone } from "../ui/product";

/* y is the height of the interest curve at this stage, in a 1000 x 280 drawing. */
const stages: { title: string; time: string; heat: string; tone: Tone; y: number; note: string; Icon: typeof Clock }[] = [
  { title: "Inquiry received", time: "Mon 9:02 AM", heat: "Hot", tone: "alert", y: 60, note: "A homeowner asks for help with storm damage.", Icon: UserRoundPlus },
  { title: "Waiting for response", time: "Mon 11:40 AM", heat: "Warm", tone: "busy", y: 108, note: "Your crew is on a roof. Nobody has replied.", Icon: Clock },
  { title: "Follow-up missed", time: "Tue 4:15 PM", heat: "Cooling", tone: "busy", y: 178, note: "The callback stays on the to-do list.", Icon: PhoneMissed },
  { title: "Opportunity lost", time: "Fri 10:20 AM", heat: "Cold", tone: "lost", y: 236, note: "They have hired another roofer.", Icon: CircleX },
];
const curve = "M0 44C40 46 80 52 125 60C230 78 280 84 375 108S520 152 625 178S770 226 875 236S960 246 1000 247";

/** One lead over one week. Scrolling moves the clock until the visitor takes the handle. */
export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [taken, setTaken] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.95"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!taken) setStage(Math.max(0, Math.min(3, Math.floor(p * 4))));
  });
  const now = stages[stage];
  const x = 12.5 + stage * 25;

  return (
    <section aria-labelledby="problem-title" className="section-y bg-mist">
      <div className="shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="problem-title" className="h2">
            More Leads. Fewer Lost Opportunities.
          </h2>
          <p className="lede mt-4 text-balance text-body">Slow replies let good leads go cold. Drag the timeline to watch one slip away.</p>
        </Reveal>

        <div ref={ref} className="panel mt-10 overflow-hidden shadow-soft lg:mt-12">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:px-6">
            <Avatar name="Dana Whitfield" className="size-10 text-[13px]" />
            <p className="min-w-0 leading-tight">
              <span className="block truncate font-semibold">Dana Whitfield</span>
              <span className="text-[14px] text-body">Storm damage</span>
            </p>
            <p className="ml-auto flex items-center gap-3">
              <span className="text-[14px] text-body max-sm:hidden">This lead is</span>
              <Pill key={now.heat} tone={now.tone} className="animate-rise px-3! py-2! text-[14px]!">
                {now.heat}
              </Pill>
            </p>
          </div>

          <div aria-hidden className="relative h-40 sm:h-52 lg:h-60">
            <p className="absolute top-4 right-4 z-10 text-[13px] text-body sm:right-6">Homeowner interest, illustrative</p>
            <div className="absolute inset-0 grid grid-cols-4">
              {stages.map((s, i) => (
                <span key={s.title} className={`border-line transition-colors duration-500 not-first:border-l ${i === stage ? "bg-mist" : ""}`} />
              ))}
            </div>
            <svg viewBox="0 0 1000 280" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
              <path d={curve} stroke="#c3cfdf" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
            </svg>
            <svg viewBox="0 0 1000 280" preserveAspectRatio="none" className="absolute inset-0 size-full transition-[clip-path] duration-700 ease-out" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} fill="none">
              <path d={`${curve}V280H0z`} fill="#3678e8" opacity="0.14" />
              <path d={curve} stroke="#3678e8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="absolute size-5 -translate-1/2 rounded-full border-[5px] border-orange bg-white shadow-soft transition-[left,top] duration-700 ease-out" style={{ left: `${x}%`, top: `${now.y / 2.8}%` }} />
          </div>

          <div className="border-t border-line pt-4">
            <label htmlFor="decay" className="flex items-baseline justify-between px-4 text-[14px] font-medium sm:px-6">
              Move the clock forward
              <output htmlFor="decay" className="text-blue">
                {now.time}
              </output>
            </label>
            {/* Three columns long, so each stop sits under the curve's marker. */}
            <input
              id="decay"
              type="range"
              min={0}
              max={3}
              step={1}
              value={stage}
              aria-valuetext={`${now.time}: ${now.title}. The lead is ${now.heat.toLowerCase()}.`}
              onChange={(e) => {
                setTaken(true);
                setStage(Number(e.target.value));
              }}
              className="time-range mx-auto block h-11 w-[calc(75%+1.5rem)]"
              style={{ "--at": `${(stage / 3) * 100}%` } as CSSProperties}
            />
          </div>

          <ol className="grid border-t border-line lg:grid-cols-4">
            {stages.map((s, i) => {
              const reached = i <= stage;
              return (
                <li key={s.title} className={`flex gap-4 border-line px-4 py-4 transition-colors duration-500 not-first:border-t sm:px-6 lg:block lg:py-6 lg:not-first:border-t-0 lg:not-first:border-l ${i === stage ? "bg-mist" : ""}`}>
                  <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-lg transition-colors duration-500 ${i === stage ? "bg-action text-white" : reached ? "bg-surface text-blue" : "bg-mist text-body"}`}>
                    <s.Icon className="size-[1.125rem]" />
                  </span>
                  <div className="lg:mt-4">
                    <h3 className="text-[17px] leading-tight font-semibold tracking-tight">{s.title}</h3>
                    <p className="meta mt-1 text-body">{s.time}</p>
                    <p className="mt-2 text-[15px] leading-snug text-body">{s.note}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-[17px] leading-snug font-semibold text-balance lg:mt-10">You may not need more leads. You need a better system for the ones you&apos;re already paying for.</p>
      </div>
    </section>
  );
}
