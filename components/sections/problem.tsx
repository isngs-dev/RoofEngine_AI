"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { type ReactNode, useRef, useState } from "react";
import { Bubble, Initials, lead } from "../ui/product";

/* What the contractor sees at each stage, and the reason it happens. */
const stages: { title: string; time: string; pain: string; evidence: ReactNode }[] = [
  {
    title: "Inquiry Received",
    time: "9:02 AM",
    pain: "Nobody responds quickly enough.",
    evidence: (
      <div className="flex items-center gap-3 rounded-lg bg-white p-3 text-navy">
        <Initials strong>{lead.initials}</Initials>
        <p className="min-w-0 text-[13px] leading-snug">
          <span className="block font-semibold">{lead.name}</span>
          <span className="block text-slate">{lead.job}</span>
        </p>
      </div>
    ),
  },
  {
    title: "Waiting for Response",
    time: "11:40 AM",
    pain: "Calls and messages get missed during busy hours.",
    evidence: (
      <div className="flex flex-col text-navy">
        <Bubble from="homeowner">Can someone come take a look?</Bubble>
        <span className="mt-1.5 text-right text-[12px] text-white/70">Unread</span>
      </div>
    ),
  },
  {
    title: "Follow-Up Missed",
    time: "Next day",
    pain: "Interested homeowners don't receive consistent follow-ups.",
    evidence: (
      <ul className="divide-y divide-white/20 border-y border-white/20 text-[13px] text-white/80">
        <li className="flex justify-between gap-3 py-2">
          Missed call <span className="text-white/65">No callback</span>
        </li>
        <li className="flex justify-between gap-3 py-2">
          Call Dana back <span className="font-semibold text-ember">Overdue</span>
        </li>
      </ul>
    ),
  },
  {
    title: "Opportunity Lost",
    time: "Day 4",
    pain: "Potential customers move on to another roofing company.",
    evidence: <p className="rounded-lg border border-dashed border-white/45 px-3 py-2 text-[13px] leading-snug text-white/75">Thanks, but we already went with another roofer.</p>,
  },
];

/**
 * One lead sliding off the roof. On wide screens the four stages hang from a line falling at a 6/12
 * pitch: each column starts half its own width lower than the last, and a plumb line drops each stage
 * just far enough for the falling line to clear its text. The headline fills the space above the line
 * and the closing statement the space below it. Scrolling moves time forward until the
 * visitor takes the slider.
 */
export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [taken, setTaken] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.85"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!taken) setStage(Math.min(3, Math.floor(p * 4)));
  });

  return (
    <section aria-labelledby="problem-title" className="on-navy">
      <div className="shell pt-20 pb-20 lg:pt-24 lg:pb-28">
        <div className="relative">
          <div className="lg:absolute lg:top-0 lg:right-0 lg:w-[54%]">
            <h2 id="problem-title" className="h2 text-[clamp(1.875rem,1.1rem+2.5vw,3.25rem)]!">
              Getting Leads Isn&apos;t the Problem. Losing Them Is.
            </h2>
            <div className="lede mt-5 max-w-lg space-y-2 text-white/75">
              <p>Think about the money you&apos;re already spending on marketing.</p>
              <p>A homeowner clicks your ad, visits your website, and submits an inquiry. But then:</p>
            </div>
          </div>

          <div ref={ref} className="relative mt-14 lg:mt-0 lg:pt-10">
            <svg aria-hidden viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute top-10 left-0 aspect-[2/1] w-full overflow-visible max-lg:hidden" fill="none" strokeWidth="3">
              <path d="M0 0 L400 200" stroke="#fff" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              {[
                { d: "M0 0 L100 50", dash: undefined },
                { d: "M100 50 L200 100", dash: "14 9" },
                { d: "M200 100 L300 150", dash: "3 13" },
              ].map((s, i) => (
                <path key={s.d} d={s.d} stroke="var(--color-ember)" strokeDasharray={s.dash} strokeLinecap={i === 2 ? "round" : undefined} vectorEffect="non-scaling-stroke" className="transition-opacity duration-700" opacity={stage > i ? 1 : 0} />
              ))}
            </svg>

            <ol className="grid max-lg:pl-8 lg:grid-cols-4">
              {stages.map((s, i) => {
                const reached = i <= stage;
                return (
                  <li key={s.title} className="relative max-lg:pb-11 max-lg:last:pb-0 lg:pr-8 lg:pt-[calc(var(--i)*50%)]" style={{ "--i": i } as React.CSSProperties}>
                    {i < 3 && (
                      <span
                        aria-hidden
                        className={`absolute top-2 -bottom-1 -left-[1.6875rem] border-l-3 transition-colors duration-700 lg:hidden ${["border-solid", "border-dashed", "border-dotted"][i]} ${stage > i ? "border-ember" : "border-white/20"}`}
                      />
                    )}
                    <div className="relative">
                      <div aria-hidden className="relative hidden pt-[45%] lg:block">
                        <span className={`absolute top-0 bottom-3 left-0 w-px origin-top transition-[scale,background-color] duration-700 ${reached ? "bg-white/50" : "scale-y-[0.4] bg-white/25"}`} />
                      </div>
                      <span
                        aria-hidden
                        className={`absolute size-4 rounded-full border-3 transition-colors duration-500 max-lg:top-1 max-lg:-left-[2.1rem] lg:-top-2 lg:-left-2 ${i === stage ? "border-ember bg-white" : reached ? "border-ember bg-ember" : "border-white/40 bg-navy"}`}
                      />
                      <p className="text-[13px] text-white/70 tabular-nums">{s.time}</p>
                      <h3 className={`mt-1 font-display text-lg leading-tight font-bold tracking-tight transition-colors duration-500 ${reached ? "" : "text-white/60"}`}>{s.title}</h3>
                      <p className={`mt-2 text-[15px] leading-snug text-pretty transition-colors duration-500 ${reached ? "text-white/85" : "text-white/60"}`}>{s.pain}</p>
                      <div aria-hidden className={`mt-4 max-w-xs transition-[opacity,translate] duration-700 ${reached ? "" : "translate-y-2 opacity-0"}`}>
                        {s.evidence}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-16 lg:absolute lg:bottom-0 lg:left-0 lg:w-[45%]">
            <p className="text-white/75">And just like that, another marketing dollar goes to waste.</p>
            <p className="mt-3 font-display text-[clamp(1.375rem,1rem+1.15vw,1.875rem)] leading-[1.2] font-bold tracking-[-0.025em] text-balance">
              You don&apos;t necessarily need more leads. You need a better system to convert the leads you&apos;re already paying for.
            </p>
          </div>
        </div>

        {/* On wide screens the track is three columns long, so each stop sits under its stage. */}
        <div className="mt-14 border-t border-white/20 pt-5 lg:mt-16">
          <label htmlFor="decay" className="flex items-baseline justify-between text-sm font-semibold">
            Drag to move time forward
            <output htmlFor="decay" className="font-medium text-white/75 tabular-nums">
              {stages[stage].time}
            </output>
          </label>
          <input
            id="decay"
            type="range"
            min={0}
            max={3}
            step={1}
            value={stage}
            aria-valuetext={`${stages[stage].time}: ${stages[stage].title}`}
            onChange={(e) => {
              setTaken(true);
              setStage(Number(e.target.value));
            }}
            className="time-range mt-1 h-11 w-full lg:w-[calc(75%+1.25rem)]"
          />
        </div>
      </div>
    </section>
  );
}
