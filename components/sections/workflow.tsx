"use client";

import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { type ComponentType, useRef } from "react";
import { Cta } from "../ui/cta";
import { useAutoplay } from "../ui/motion";
import { AdScene, CalendarScene, ChatScene, FollowUpScene, LandingScene } from "./workflow-scenes";

const steps = [
  { title: "Attract Homeowners", text: "Google and Meta campaigns reach homeowners who are actively looking for roofing services.", Scene: AdScene },
  { title: "Capture Every Inquiry", text: "A dedicated landing page turns that advertising traffic into homeowner inquiries.", Scene: LandingScene },
  { title: "Engage Instantly", text: "Your AI Sales Assistant answers initial questions and collects roofing project details.", Scene: ChatScene },
  { title: "Follow Up Automatically", text: "Automated communication keeps potential customers engaged.", Scene: FollowUpScene },
  { title: "Schedule Inspections", text: "Calendar integration helps move interested homeowners towards booking an inspection.", Scene: CalendarScene },
];

/**
 * One list, two layouts. On wide screens the five stages sit along a line and the chosen stage opens in the bay below.
 * On smaller screens the same list runs down the page with every stage open.
 */
export function Workflow() {
  const ref = useRef<HTMLOListElement>(null);
  const { index: active, choose, paused, setPaused, reduced } = useAutoplay(ref, steps.length, 7000);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="on-dark py-[clamp(4.5rem,7vw,6.5rem)]">
      <div className="shell flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
        <h2 id="how-title" className="h2">
          From First Click to <br className="max-sm:hidden" />
          Booked Inspection.
        </h2>
        <div className="flex max-w-md items-end gap-6">
          <p className="lede text-ivory/75">One connected system that brings your marketing and sales process together.</p>
          {!reduced && (
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play workflow" : "Pause workflow"} className="grid size-11 shrink-0 place-items-center border border-ivory/30 transition-colors hover:bg-ivory hover:text-forest max-lg:hidden">
              {paused ? <Play className="size-4" strokeWidth={1.75} /> : <Pause className="size-4" strokeWidth={1.75} />}
            </button>
          )}
        </div>
      </div>

      <ol ref={ref} className="shell mt-12 grid lg:mt-14 lg:grid-cols-5">
        {steps.map(({ title, text, Scene }, i) => {
          const on = i === active;
          return (
            <li key={title} data-step className="relative max-lg:pb-14 max-lg:pl-8 max-lg:last:pb-0 lg:contents">
              <span aria-hidden className="absolute top-2 bottom-0 left-[5px] w-px bg-ivory/25 lg:hidden" />
              <div className={`group relative transition-colors duration-300 lg:row-start-1 lg:pt-7 lg:pr-6 lg:pb-9 ${on ? "" : "lg:text-ivory/70"}`} style={{ gridColumnStart: i + 1 }}>
                {/* The line fills up to the current stage */}
                <span aria-hidden className="absolute inset-x-0 top-[5px] h-px bg-ivory/25 max-lg:hidden">
                  <span className={`absolute inset-x-0 -top-px h-[3px] origin-left bg-terra transition-transform duration-700 ease-out ${i < active ? "" : "scale-x-0"}`} />
                </span>
                <span aria-hidden className={`absolute top-0 left-0 size-[11px] transition-colors duration-300 max-lg:top-1 max-lg:-left-8 max-lg:bg-terra ${i <= active ? "lg:bg-terra" : "bg-ivory/50"}`} />
                <p className="meta">STEP 0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight font-medium tracking-tight lg:text-xl">{title}</h3>
                <p className="mt-2 max-w-md text-[16px] leading-snug text-pretty text-ivory/75 lg:text-[15px]">{text}</p>
                <button type="button" aria-label={title} aria-current={on ? "step" : undefined} onClick={() => choose(i)} className="absolute inset-0 max-lg:hidden" />
                <span aria-hidden className={`absolute bottom-0 left-0 size-0 border-x-[11px] border-b-[11px] border-x-transparent border-b-pine transition-transform duration-300 max-lg:hidden ${on ? "" : "translate-y-3"}`} />
              </div>
              <Stage Scene={Scene} className={on ? "" : "lg:hidden"} />
            </li>
          );
        })}
      </ol>
      <div className="shell mt-12 lg:mt-10">
        <Cta location="workflow" className="max-sm:w-full" />
      </div>
    </section>
  );
}

function Stage({ Scene, className }: { Scene: ComponentType<{ on: boolean }>; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // A stage hidden by CSS never intersects, so every scene replays each time it is opened.
  const on = useInView(ref, { amount: 0.3 });
  return (
    <div ref={ref} className={`relative overflow-hidden bg-pine max-lg:mt-6 lg:col-span-full lg:row-start-2 lg:h-[27rem] ${className}`}>
      <Scene on={on} />
    </div>
  );
}
