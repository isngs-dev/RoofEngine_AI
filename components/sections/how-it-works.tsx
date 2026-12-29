"use client";

import { m, transform, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Cta } from "../ui/cta";
import { AdScene, CalendarScene, ChatScene, FollowUpScene, LandingScene } from "./workflow-scenes";

const steps = [
  { title: "Attract Homeowners", text: "Google and Meta campaigns bring potential customers to your business.", Scene: AdScene },
  { title: "Capture Every Inquiry", text: "A dedicated landing page collects homeowner information.", Scene: LandingScene },
  { title: "Engage Instantly", text: "Your AI Sales Assistant starts the conversation and gathers project details.", Scene: ChatScene },
  { title: "Follow Up Automatically", text: "Automated communication keeps potential customers engaged.", Scene: FollowUpScene },
  { title: "Schedule Inspections", text: "Calendar integration helps move interested prospects towards an inspection.", Scene: CalendarScene },
];

/* Scroll progress to camera position (0 to 4). The camera rests at each step, then climbs to the next. */
const position = transform([0, 0.05, 0.21, 0.3, 0.46, 0.54, 0.7, 0.79, 0.95, 1], [0, 0, 1, 1, 2, 2, 3, 3, 4, 4]);
const rests = [0.02, 0.255, 0.5, 0.745, 0.98];

/**
 * The answer to the falling line in the problem section: here the lead's line climbs, at the same pitch.
 * Tall, wide screens pin a camera that travels up the line from step to step (`pin`, see globals.css).
 * Phones, tablets and reduced motion get the same steps as a vertical workflow.
 */
export function HowItWorks() {
  const track = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  const pinned = useScroll({ target: track, offset: ["start start", "end end"] });
  const flowing = useScroll({ target: list, offset: ["start 0.6", "end 0.6"] });
  const camera = useSpring(useTransform(pinned.scrollYProgress, position), { stiffness: 170, damping: 30 });
  const down = useSpring(flowing.scrollYProgress, { stiffness: 140, damping: 30 });

  // One step is one container width across and half that up: a 6/12 pitch. The line runs from half a
  // step before the first scene to the last one, so it ends at the booked inspection.
  const canvas = useTransform(camera, (p) => `translate3d(${-100 * p}cqw, ${50 * p}cqw, 0)`);
  const climbed = useTransform(camera, (p) => (p + 0.5) / 4.5);
  const rail = useTransform(camera, (p) => p / 4);

  const isPinned = () => window.matchMedia("(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)").matches;
  useMotionValueEvent(pinned.scrollYProgress, "change", (p) => {
    if (isPinned()) setActive(Math.round(position(p)));
  });
  // Stacked steps differ in height, so the active one is measured: the last to cross 60% of the viewport.
  useMotionValueEvent(flowing.scrollYProgress, "change", () => {
    if (isPinned()) return;
    const passed = [...list.current!.querySelectorAll("[data-step]")].filter((el) => el.getBoundingClientRect().top < window.innerHeight * 0.6);
    setActive(Math.max(0, passed.length - 1));
  });

  const goTo = (i: number) => {
    const el = track.current!;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * rests[i] });
  };

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="on-mist">
      <div className="shell grid gap-8 pt-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
        <h2 id="how-title" className="h2 text-[clamp(1.875rem,1.1rem+2.5vw,3.25rem)]!">
          From First Click to Booked Inspection. <span className="lg:block">One Connected System.</span>
        </h2>
        <div>
          <p className="lede text-slate">Roof Engine AI takes care of the follow-up process so fewer opportunities slip through the cracks.</p>
          <Cta location="how_it_works" variant="text-cta" className="mt-3">
            I Want More Booked Inspections
          </Cta>
        </div>
      </div>

      <div ref={track} className="pin:h-[460vh]">
        <div className="pin:@container pin:sticky pin:top-0 pin:h-screen pin:overflow-hidden">
          <m.ol ref={list} style={{ "--camera": canvas } as never} className="relative max-w-[80rem] pt-12 pb-[clamp(4.5rem,9vw,8rem)] pin:absolute pin:inset-0 pin:max-w-none pin:[transform:var(--camera)] pin:p-0">
            {/* The line: vertical rail when stacked, climbing when pinned */}
            <li aria-hidden role="presentation" className="absolute top-14 bottom-32 left-[1.5625rem] w-0.5 bg-slate/25 md:left-[2.8125rem] pin:hidden">
              <m.div className="h-full origin-top bg-ember" style={{ scaleY: down }} />
            </li>
            <li aria-hidden role="presentation" className="absolute top-[calc(50%+25cqw)] left-0 hidden h-0.5 w-[503.115cqw] origin-left -rotate-[26.565deg] bg-slate/25 pin:block">
              <m.div className="h-[3px] origin-left bg-ember" style={{ scaleX: climbed }} />
            </li>

            {steps.map(({ title, text, Scene }, i) => (
              <li
                key={title}
                data-step
                style={{ "--i": i } as React.CSSProperties}
                className="relative pb-16 last:pb-0 pin:absolute pin:top-[calc(var(--i)*-50cqw)] pin:left-[calc(var(--i)*100cqw)] pin:flex pin:h-full pin:w-full pin:items-center pin:pt-18 pin:pb-24"
              >
                <div className="shell pl-14! md:pl-20! pin:grid pin:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] pin:gap-12 pin:pl-10!">
                  <span aria-hidden className={`absolute top-1.5 left-5 size-3 rounded-full border-2 transition-colors duration-300 md:left-10 pin:hidden ${i <= active ? "border-ember bg-ember" : "border-slate/50 bg-mist"}`} />
                  <div>
                    <p className="text-sm font-semibold text-slate">STEP 0{i + 1}</p>
                    <h3 className="mt-2 font-display text-[1.5rem] leading-[1.05] font-extrabold tracking-[-0.03em] uppercase pin:text-[clamp(1.75rem,2.6vw,2.375rem)]">{title}</h3>
                    <p className="lede mt-4 max-w-md text-slate">{text}</p>
                  </div>
                  <div className="mt-7 min-w-0 pin:mt-0">
                    <Scene on={i <= active} />
                  </div>
                </div>
              </li>
            ))}
          </m.ol>

          {/* Horizontal timeline */}
          <div className="absolute inset-x-0 bottom-0 hidden border-t border-line bg-white pin:block">
            <div className="absolute inset-x-0 -top-px h-[3px]">
              <m.div className="h-full origin-left bg-ember" style={{ scaleX: rail }} />
            </div>
            <div className="shell grid grid-cols-5">
              {steps.map((s, i) => (
                <button key={s.title} type="button" onClick={() => goTo(i)} aria-current={i === active ? "step" : undefined} className={`min-h-16 pr-3 text-left text-sm font-semibold transition-colors duration-300 ${i === active ? "text-navy" : "text-slate hover:text-navy"}`}>
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
