"use client";

import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { Check, Pause, Play, Search } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { ease } from "../ui/motion";
import { Bubble, Initials, lead, Mock, Panel, Status, Typing } from "../ui/product";

const stages = [
  { label: "Inquiry", ms: 2600, tone: "new", status: "New inquiry" },
  { label: "AI engaged", ms: 2200, tone: "active", status: "AI engaging" },
  { label: "Conversation", ms: 4600, tone: "active", status: "In conversation" },
  { label: "Follow-up", ms: 3600, tone: "active", status: "Follow-up sent" },
  { label: "Inspection", ms: 5000, tone: "done", status: "Inspection set" },
] as const;
const LAST = stages.length - 1;

const others = [
  { initials: "MH", name: "Marcus Hale", job: "Leak repair", status: "In conversation", time: "5:40 PM" },
  { initials: "PN", name: "Priya Nair", job: "Storm damage", status: "Follow-up sent", time: "3:15 PM" },
  { initials: "TO", name: "Tom Okafor", job: "Flashing repair", status: "In conversation", time: "1:02 PM" },
];

const days = [
  ["Mon", 12],
  ["Tue", 13],
  ["Wed", 14],
  ["Thu", 15],
  ["Fri", 16],
] as const;

export function HeroDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = visible && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStage((s) => (s + 1) % stages.length), stages[stage].ms);
    return () => clearTimeout(t);
  }, [playing, stage]);

  const { tone, status } = stages[stage];

  return (
    <div ref={ref} className="relative min-w-0">
      {/* The roof: a navy plane at a true 6/12 pitch. Its edge passes just above the playback rail
          at every width, so the window straddles it and the rail always sits on navy. */}
      <div aria-hidden className="absolute bottom-[5.25rem] left-0 -z-10">
        <div className="absolute top-0 -left-[100vw] h-[200vw] min-h-[90rem] w-[300vw] origin-[100vw_0] -skew-y-[26.565deg] border-t-3 border-ember bg-navy" />
      </div>

      <div className="animate-rise [animation-delay:0.12s]">
        <Mock
          label="Sample Roof Engine AI dashboard. A new homeowner inquiry arrives, the AI Sales Assistant replies, a conversation collects project details, a follow-up is sent, and an inspection is scheduled."
          className="block"
        >
          <Panel className="overflow-hidden shadow-lift!">
            <div className="flex h-12 items-center justify-between gap-4 border-b border-line px-4">
              <span className="font-display text-[15px] font-bold">Leads</span>
              <span className="flex h-7 w-40 items-center gap-2 rounded bg-mist px-2.5 text-[12px] text-slate ring-1 ring-line ring-inset">
                <Search className="size-3.5" /> Search
              </span>
            </div>

            <div className="grid sm:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
              {/* Lead list */}
              <div className="border-line bg-mist sm:border-r">
                <div className="relative border-b border-line bg-white before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-ember">
                  <m.div key={stage === 0 ? "in" : "row"} initial={stage === 0 ? { opacity: 0, y: -14 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.25 }}>
                    <LeadRow initials={lead.initials} name={lead.name} job={lead.job} time="6:12 PM" strong>
                      <Swap id={status}>
                        <Status tone={tone}>{status}</Status>
                      </Swap>
                    </LeadRow>
                  </m.div>
                </div>
                <div className="max-sm:hidden">
                  {others.map((o) => (
                    <div key={o.name} className="border-b border-line last:border-0">
                      <LeadRow {...o}>
                        <Status tone="idle">{o.status}</Status>
                      </LeadRow>
                    </div>
                  ))}
                </div>
              </div>

              {/* Open lead. Fixed height so nothing on the page shifts while messages arrive. */}
              <div className="flex h-[24.5rem] flex-col">
                <dl className="flex justify-between gap-4 border-b border-line px-4 py-3 text-[12px]">
                  {[
                    ["Project", lead.job],
                    ["Location", lead.area],
                    ["Source", lead.source],
                  ].map(([k, v]) => (
                    <div key={k} className="min-w-0 max-[22rem]:last:hidden">
                      <dt className="text-slate">{k}</dt>
                      <dd className="truncate font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-1 flex-col gap-2 px-4 py-3">
                  <p className="text-center text-[11px] text-slate">Inquiry from landing page, 6:12 PM</p>
                  <m.div key={stage === 0 ? "arriving" : "arrived"} className="flex flex-col" initial={stage === 0 ? { opacity: 0, y: 8 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.5, ease }}>
                    <Bubble from="homeowner">We lost some shingles in the last storm. Can someone take a look?</Bubble>
                  </m.div>
                  {stage === 1 && (
                    <Pop key="typing">
                      <Typing />
                    </Pop>
                  )}
                  {stage >= 2 && (
                    <>
                      <Pop from="ai">Hi Dana, thanks for reaching out. Is this a repair or a full replacement?</Pop>
                      <Pop from="homeowner" delay={1}>
                        Full replacement.
                      </Pop>
                      <Pop from="ai" delay={2.2}>
                        Got it. Would Tuesday or Thursday work for an inspection?
                      </Pop>
                    </>
                  )}
                </div>
                <div className="flex h-10 items-center gap-2 border-t border-line px-4 text-[12px] text-slate">
                  <span className={`size-2 rounded-full transition-colors duration-500 ${stage === 0 ? "bg-line" : "bg-ember"}`} />
                  AI Sales Assistant {stage === 0 ? "ready" : "active"}
                </div>
              </div>
            </div>

            {/* The two outcomes, part of the same record */}
            <div className="grid border-t border-line sm:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
              <div className={`border-line px-4 py-3 transition-colors duration-500 max-sm:border-b sm:border-r ${stage === 3 ? "bg-ember/10" : ""}`}>
                <div className="flex h-6 items-center justify-between text-[13px] font-semibold">
                  Follow-up
                  <Swap id={String(stage >= 3)}>{stage >= 3 ? <Status tone="active">Sent</Status> : <Status tone="idle">Waiting</Status>}</Swap>
                </div>
                <ul className="mt-2 space-y-1.5 text-[12px]">
                  <Tick on={stage >= 2}>First reply</Tick>
                  <Tick on={stage >= 3}>Inspection times</Tick>
                  <Tick on={stage >= 4}>Homeowner replied</Tick>
                </ul>
              </div>
              <div className={`px-4 py-3 transition-colors duration-500 ${stage === LAST ? "bg-ember/10" : ""}`}>
                <div className="flex h-6 items-center justify-between text-[13px] font-semibold">
                  Inspection
                  <Swap id={String(stage === LAST)}>{stage === LAST ? <Status tone="done">Scheduled</Status> : <Status tone="idle">Not set</Status>}</Swap>
                </div>
                <div className="mt-2 grid grid-cols-5 gap-1 min-[22rem]:gap-1.5">
                  {days.map(([d, n]) => {
                    const set = stage === LAST && d === "Tue";
                    return (
                      <div key={d} className={`relative h-[3.75rem] rounded border px-1.5 py-1 text-[11px] leading-tight whitespace-nowrap max-[22rem]:px-0.5 max-[22rem]:text-[10px] transition-colors duration-500 ${set ? "border-ember bg-ember font-semibold" : "border-line bg-white text-slate"}`}>
                        {d} {n}
                        <span className={`mt-1 block transition-opacity duration-500 ${set ? "opacity-100" : "opacity-0"}`}>10 AM</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Panel>
        </Mock>
      </div>

      {/* Playback: jump to a stage, or pause the demo. */}
      <div className="mt-7 h-[4.75rem] text-white">
        <div className="flex items-start gap-3">
          <div className="grid flex-1 grid-cols-5 gap-2" role="group" aria-label="Demo stages">
            {stages.map((s, i) => (
              <button
                key={s.label}
                type="button"
                aria-current={i === stage ? "step" : undefined}
                aria-label={`Show stage ${i + 1}: ${s.label}`}
                onClick={() => {
                  setStage(i);
                  setPaused(true);
                }}
                className="group min-h-11 pt-2 text-left"
              >
                <span className="block h-[3px] overflow-hidden bg-white/25 transition-colors group-hover:bg-white/50">
                  <m.span
                    key={`${i}-${stage}-${playing}`}
                    className="block h-full origin-left bg-ember"
                    initial={{ scaleX: i < stage || (i === stage && !playing) ? 1 : 0 }}
                    animate={{ scaleX: i <= stage ? 1 : 0 }}
                    transition={i === stage && playing ? { duration: s.ms / 1000, ease: "linear" } : { duration: 0 }}
                  />
                </span>
                <span className={`mt-2 block text-[12px] leading-tight max-sm:hidden ${i === stage ? "font-semibold" : "text-white/70"}`}>{s.label}</span>
              </button>
            ))}
          </div>
          {!reduced && (
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play demo" : "Pause demo"} className="-mt-3 -mr-3 grid size-11 shrink-0 place-items-center text-white/75 transition-colors hover:text-white">
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </button>
          )}
        </div>
        <p className="mt-1 text-[12px] text-white/70">
          <span className="font-semibold text-white sm:hidden">{stages[stage].label}. </span>Illustrative interface with sample data.
        </p>
      </div>
    </div>
  );
}

function LeadRow({ initials, name, job, time, strong, children }: { initials: string; name: string; job: string; time: string; strong?: boolean; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 px-4 py-3">
      <Initials strong={strong}>{initials}</Initials>
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[13px] font-semibold">{name}</span>
          <span className="shrink-0 text-[11px] text-slate tabular-nums sm:max-xl:hidden">{time}</span>
        </p>
        <div className="max-sm:flex max-sm:items-center max-sm:justify-between">
          <p className="truncate text-[12px] text-slate">{job}</p>
          <div className="mt-1.5 max-sm:mt-0.5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Swap({ id, children }: { id: string; children: ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.span key={id} className="inline-flex" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.22, ease }}>
        {children}
      </m.span>
    </AnimatePresence>
  );
}

function Pop({ from, delay = 0, children }: { from?: "ai" | "homeowner"; delay?: number; children: ReactNode }) {
  return (
    <m.div className="flex flex-col" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay, ease }}>
      {from ? <Bubble from={from}>{children}</Bubble> : children}
    </m.div>
  );
}

function Tick({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <li className={`flex items-center gap-2 transition-colors duration-500 ${on ? "font-medium text-navy" : "text-slate"}`}>
      <span className={`grid size-3.5 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${on ? "border-ember bg-ember text-navy" : "border-slate/50 bg-white text-transparent"}`}>
        <Check className="size-2.5" strokeWidth={3.5} />
      </span>
      {children}
    </li>
  );
}
