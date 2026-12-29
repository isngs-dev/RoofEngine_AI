"use client";

import { useInView } from "framer-motion";
import { CalendarCheck, Megaphone, MessagesSquare, PanelTop, Pause, Play, Send } from "lucide-react";
import { type ComponentType, useRef } from "react";
import { Cta } from "../ui/cta";
import { useAutoplay } from "../ui/motion";
import { AdScene, CalendarScene, ChatScene, FollowUpScene, LandingScene } from "./workflow-scenes";

const steps = [
  { title: "Attract", text: "Google and Meta ads reach homeowners looking for roofing work.", Icon: Megaphone, Scene: AdScene },
  { title: "Capture", text: "A dedicated landing page turns clicks into inquiries.", Icon: PanelTop, Scene: LandingScene },
  { title: "Engage", text: "Your AI Sales Assistant replies and collects project details.", Icon: MessagesSquare, Scene: ChatScene },
  { title: "Follow Up", text: "Automatic texts and emails keep homeowners engaged.", Icon: Send, Scene: FollowUpScene },
  { title: "Schedule", text: "Homeowners pick an inspection time on your calendar.", Icon: CalendarCheck, Scene: CalendarScene },
];
const MS = 6500;

/** Five stages on one line. The chosen stage plays in the window below, and an orange line fills toward the next one. */
export function Workflow() {
  const ref = useRef<HTMLDivElement>(null);
  const { index: active, choose, paused, setPaused, playing, reduced } = useAutoplay(ref, steps.length, MS);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="on-dark bg-deep py-[clamp(4rem,6vw,5.5rem)]">
      <div className="shell flex items-end justify-between gap-6">
        <h2 id="how-title" className="h2">
          From Click to Booked Inspection.
        </h2>
        {!reduced && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play workflow" : "Pause workflow"} className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/30 transition-colors hover:bg-white hover:text-navy">
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
        )}
      </div>

      <div ref={ref} className="shell mt-9 lg:mt-12">
        <ol className="grid grid-cols-5">
          {steps.map(({ title, text, Icon }, i) => {
            const on = i === active;
            return (
              <li key={title} data-step className="group relative text-center">
                {i < steps.length - 1 && (
                  <span aria-hidden className="absolute top-[calc(1.375rem-1px)] left-1/2 h-0.5 w-full bg-white/20 lg:top-[calc(1.75rem-1px)]">
                    <span
                      key={`${on}-${playing}`}
                      className={`block h-full origin-left ${i < active ? "bg-bright" : on && playing ? "bg-orange" : "scale-x-0"}`}
                      style={on && playing ? { animation: `fill ${MS}ms linear both` } : undefined}
                    />
                  </span>
                )}
                <span aria-hidden className={`relative mx-auto grid size-11 place-items-center rounded-full transition-[background-color,color,box-shadow] duration-300 lg:size-14 ${on ? "bg-orange text-deep shadow-[0_0_0_6px_rgb(242_140_69/0.25)]" : i < active ? "bg-action text-white" : "bg-navy text-white/80 ring-1 ring-white/25 group-hover:bg-blue group-hover:text-white"}`}>
                  <Icon className="size-[1.125rem] lg:size-5.5" />
                </span>
                <h3 className={`mt-4 text-[12px] leading-tight font-semibold sm:text-[16px] lg:mt-5 lg:text-[19px] lg:tracking-tight ${on ? "" : "text-white/75"}`}>{title}</h3>
                <p className={`mx-auto mt-1.5 max-w-[13.5rem] px-2 text-[15px] leading-snug text-balance max-lg:sr-only ${on ? "text-white/90" : "text-white/70"}`}>{text}</p>
                <button type="button" aria-label={title} aria-current={on ? "step" : undefined} onClick={() => choose(i)} className="absolute inset-0 rounded-lg" />
              </li>
            );
          })}
        </ol>
        <p key={active} aria-hidden className="mx-auto mt-5 min-h-11 max-w-sm animate-rise text-center text-[16px] leading-snug text-balance text-white/85 lg:hidden">
          {steps[active].text}
        </p>
        <Stage key={steps[active].title} Scene={steps[active].Scene} />
        <p className="mt-3 text-[13px] text-white/70">Sample data</p>
      </div>

      <div className="shell mt-6 flex justify-center">
        <Cta location="workflow" className="max-sm:w-full" />
      </div>
    </section>
  );
}

function Stage({ Scene }: { Scene: ComponentType<{ on: boolean }> }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div ref={ref} className="mt-5 h-[31rem] max-[359px]:h-[34rem] overflow-hidden rounded-2xl bg-mist text-navy lg:mt-9 lg:h-[26rem]">
      <Scene on={on} />
    </div>
  );
}
