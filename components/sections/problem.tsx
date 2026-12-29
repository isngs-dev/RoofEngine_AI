"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";

const stages = [
  { title: "Inquiry received", time: "Mon 9:02 AM", heat: "Hot", height: "100%", home: "“The storm took some shingles off. Can someone take a look?”", homeNote: "Sent from your website", office: "One new inquiry in the inbox. Nobody has opened it.", officeNote: "Unanswered" },
  { title: "Waiting for response", time: "Mon 11:40 AM", heat: "Warm", height: "62%", home: "“Hi, just checking you got my message?”", homeNote: "Second message", office: "The crew is on a tear-off. The phone is in the truck.", officeNote: "Response delayed" },
  { title: "Follow-up missed", time: "Tue 4:15 PM", heat: "Cooling", height: "28%", home: "Still no call. Starts searching for roofers again.", homeNote: "Contacts another contractor", office: "“Call Dana back” is still on the to-do list.", officeNote: "Callback missed" },
  { title: "Opportunity lost", time: "Fri 10:20 AM", heat: "Cold", height: "5%", home: "“Thanks, but we already went with another roofer.”", homeNote: "Job awarded elsewhere", office: "You finally get through, four days later.", officeNote: "Too late" },
];

/**
 * Two lanes on one clock: what the homeowner does above, what happens at the office below.
 * The bars between headline and lanes are the lead's heat. Scrolling moves the clock until the visitor takes the handle.
 */
export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [taken, setTaken] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.9"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!taken) setStage(Math.max(0, Math.min(3, Math.floor(p * 4))));
  });
  const now = stages[stage];

  return (
    <section aria-labelledby="problem-title" className="on-dark section-y">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <h2 id="problem-title" className="h2 max-w-[15em]">
            <span className="block">Getting Leads Isn&apos;t the Problem.</span> <span className="block text-terra-lit">Losing Them Is.</span>
          </h2>
          <p className="flex items-baseline gap-4">
            <span className="text-[15px] text-ivory/75">This lead is</span>
            <span key={now.heat} className="animate-rise font-display text-4xl tracking-tight lg:min-w-[4.2em]">
              {now.heat}
            </span>
          </p>
        </div>

        <div ref={ref} className="mt-12 lg:mt-16">
          <div aria-hidden className="grid h-36 grid-cols-4 items-end gap-px lg:h-52">
            {stages.map((s, i) => (
              <div key={s.title} className={`origin-bottom transition-[scale,background-color] duration-700 ease-out ${i <= stage ? (i === stage ? "bg-terra" : "bg-terra/45") : "scale-y-[0.02] bg-ivory/40"}`} style={{ height: s.height }} />
            ))}
          </div>

          <div className="relative border-t border-ivory/30 pt-4">
            <label htmlFor="decay" className="flex items-baseline justify-between text-[15px] font-medium">
              Move the clock forward
              <output htmlFor="decay" className="font-mono text-[14px] text-terra-lit">
                {now.time}
              </output>
            </label>
            {/* Three columns long, so each stop lands on the left edge of its stage. */}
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
              className="time-range mt-1 block h-12 w-full lg:w-[calc(75%+0.75rem)]"
            />
          </div>

          <ol className="mt-4 grid lg:grid-cols-4 lg:grid-rows-[auto_auto_auto]">
            {stages.map((s, i) => {
              const reached = i <= stage;
              return (
                <li key={s.title} className={`grid border-ivory/20 transition-colors duration-500 max-lg:border-t sm:max-lg:grid-cols-2 max-lg:py-7 lg:row-span-3 lg:grid-rows-subgrid lg:border-l ${reached ? "" : "text-ivory/65"}`}>
                  <div className="col-span-full lg:px-5 lg:pt-1 lg:pb-7">
                    <p className="meta">{s.time}</p>
                    <h3 className="mt-1.5 font-display text-xl leading-tight font-medium tracking-tight">{s.title}</h3>
                  </div>
                  <Lane who="Homeowner" note={s.homeNote} reached={reached} className={reached ? "bg-ivory text-forest" : "bg-pine"}>
                    {s.home}
                  </Lane>
                  <Lane who="Your office" note={s.officeNote} reached={reached} className="border-ivory/20 border-b max-lg:border-r max-sm:border-l sm:max-lg:border-t">
                    {s.office}
                  </Lane>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mt-16 ml-auto max-w-[25em] font-display text-[clamp(1.375rem,1.1rem+1.1vw,2rem)] leading-[1.22] tracking-[-0.025em] text-balance lg:mt-24">
          You don&apos;t necessarily need more leads. You need a better system to convert the leads you&apos;re already paying for.
        </p>
      </div>
    </section>
  );
}

function Lane({ who, note, reached, className, children }: { who: string; note: string; reached: boolean; className: string; children: string }) {
  return (
    <div className={`flex flex-col p-5 transition-colors duration-500 max-lg:mt-4 max-sm:last:mt-0 lg:min-h-44 ${className}`}>
      <p className={`meta ${reached ? "opacity-80" : ""}`}>{who}</p>
      <p className="mt-2.5 text-[16px] leading-snug text-pretty">{children}</p>
      <p className="mt-auto pt-5 text-[13px] font-semibold">{note}</p>
    </div>
  );
}
