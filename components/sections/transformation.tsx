"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Home, JobSite } from "../ui/house";

type Mode = "manual" | "connected";
const events: { time: string; who: string; manual: string; connected: string }[] = [
  { time: "2:14 PM", who: "At the house", manual: "A homeowner fills in your form about missing shingles.", connected: "A homeowner fills in your form about missing shingles." },
  { time: "2:14 PM", who: "On the job site", manual: "You're on a roof. The alert goes unseen.", connected: "You're on a roof. The AI Sales Assistant replies and asks about the damage." },
  { time: "5:40 PM", who: "End of the day", manual: "You call back from the truck. It goes to voicemail.", connected: "A follow-up text goes out with open inspection times." },
  { time: "8:41 AM", who: "Next morning", manual: "No word yet. Calling again is on your list.", connected: "The homeowner picks a time. The inspection is on your calendar." },
];

/** One afternoon, two ways of handling it. The drawing stays put while the switch changes what happens between the houses. */
export function Transformation() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("connected");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);
  const linked = mode === "connected";

  return (
    <section ref={ref} aria-labelledby="better-title" className="on-dark overflow-hidden pt-[clamp(5rem,9vw,8rem)]">
      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <h2 id="better-title" className="h2 max-w-[11em]">
          Every Inquiry Deserves a Better <span className="whitespace-nowrap">Follow-Up.</span>
        </h2>
        <fieldset>
          <legend className="mb-3 text-[15px] text-ivory/75">Same afternoon, handled two ways</legend>
          <div className="flex border border-ivory/40">
            {(
              [
                ["manual", "By hand"],
                ["connected", "With Roof Engine AI"],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex min-h-12 cursor-pointer items-center px-5 text-[15px] font-semibold transition-colors has-checked:bg-ivory has-checked:text-forest has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-terra">
                <input type="radio" name="handling" value={value} checked={mode === value} onChange={() => setMode(value)} className="sr-only" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div role="img" aria-label="Elevation drawing of a crew re-roofing one house, and a homeowner at a lit window in another house with shingles missing from the roof." className="shell relative mt-14 lg:mt-10">
        <m.svg aria-hidden style={{ x: drift }} viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-1/2 w-full scale-110 text-pine" fill="currentColor">
          <path d="M0 200V120l70-44 70 44v30h60V96l90-50 90 50v60h70v-46l60-36h120l60 36v50h90V84l100-54 100 54v70h60v-40l80-46 80 46v36h70V90l90-48 90 48v50h50v-30l60-34 40 24v100z" />
        </m.svg>
        <div aria-hidden className="relative grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-end lg:grid-cols-[minmax(0,6fr)_minmax(0,2fr)_minmax(0,4.4fr)]">
          <JobSite className="block w-full" />
          <div className="relative h-full max-lg:hidden">
            <span className={`absolute inset-x-2 top-[52%] border-t-2 transition-colors duration-500 ${linked ? "border-solid border-terra" : "border-dashed border-ivory/40"}`} />
            <span key={mode} className="absolute inset-x-0 top-[52%] mt-4 animate-rise text-center text-[15px] leading-snug font-medium">{linked ? "Answered in the moment" : "Voicemail"}</span>
            {!linked && <span className="absolute top-[52%] left-1/2 h-1 w-12 -translate-x-1/2 -translate-y-px bg-forest" />}
          </div>
          <Home className="block w-full" />
        </div>
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-sage" />
      </div>

      <div className="bg-pine">
        <ol className="shell grid sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
          {events.map((e, i) => (
            <li key={e.who} className="border-ivory/20 py-6 max-sm:border-t max-sm:first:border-t-0 sm:py-8 sm:pr-6 lg:py-10 lg:not-first:border-l lg:not-first:pl-6">
              <p className="meta text-ivory/75">{e.time}</p>
              <p className="mt-1 font-display text-lg font-medium">{e.who}</p>
              <p key={mode} className={`mt-2.5 text-[16px] leading-snug text-pretty text-ivory/90 ${i ? "animate-rise" : ""}`} style={{ animationDelay: `${i * 90}ms` }}>
                {e[mode]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
