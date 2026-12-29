"use client";

import { useInView } from "framer-motion";
import { Check, Mail, MessageSquare, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { Dot, leads } from "../ui/product";

const questions = [
  { ask: "What's going on with your roof?", field: "Issue", answers: ["Storm damage", "A leak", "It's getting old"] },
  { ask: "Is any water getting inside?", field: "Water inside", answers: ["Yes", "Not that I can see"] },
  { ask: "Roughly how old is the roof?", field: "Roof age", answers: ["Under 10 years", "10 to 20 years", "Over 20 years"] },
];

/** The visitor plays the homeowner. Each answer is written into the job record underneath. */
export function Intake() {
  const [answers, setAnswers] = useState<string[]>([]);
  const q = questions[answers.length];
  return (
    <div className="flex h-full flex-col">
      <div className="min-h-[13.5rem] flex-1 sm:min-h-48" aria-live="polite">
        <div key={answers.length} className="animate-rise">
          <p className="font-display text-[clamp(1.625rem,1.2rem+1.4vw,2.25rem)] leading-[1.1] tracking-[-0.03em] text-balance">{q ? q.ask : "Thanks. That's what we need to line up an inspection."}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {q ? (
              q.answers.map((a) => (
                <button key={a} type="button" onClick={() => setAnswers([...answers, a])} className="min-h-11 border border-forest/40 px-4 text-[15px] font-medium transition-colors hover:border-forest hover:bg-forest hover:text-ivory">
                  {a}
                </button>
              ))
            ) : (
              <button type="button" onClick={() => setAnswers([])} className="link gap-2">
                <RotateCcw className="size-4" aria-hidden /> Start again
              </button>
            )}
          </div>
        </div>
      </div>
      <dl className="grid grid-cols-3 border-t border-forest/25">
        {questions.map((item, i) => (
          <div key={item.field} className="border-forest/25 pt-3 pr-2 not-first:border-l not-first:pl-3 sm:not-first:pl-4">
            <dt className="meta text-moss">{item.field}</dt>
            <dd className="mt-1 min-h-10 text-[14px] leading-5 font-semibold sm:text-[15px]">{answers[i] && <span className="block animate-rise">{answers[i]}</span>}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const plan = [
  { day: "Day 0", kind: "Text", text: "Thanks for your inquiry" },
  { day: "Day 1", kind: "Text", text: "Any questions about your roof?" },
  { day: "Day 3", kind: "Email", text: "Open inspection times" },
  { day: "Day 7", kind: "Text", text: "Still need a hand?" },
];

export function FollowUpPlan() {
  const [replied, setReplied] = useState(false);
  return (
    <div>
      <ol className="border-t border-forest/40">
        {plan.map((p, i) => {
          const off = replied && i > 1;
          const Icon = p.kind === "Email" ? Mail : MessageSquare;
          return (
            <li key={p.day} className="grid grid-cols-[3.25rem_1.25rem_1fr_auto] items-center gap-3 border-b border-forest/40 py-3.5 text-[15px]">
              <span className="meta">{p.day}</span>
              <Icon className="size-4" strokeWidth={1.75} aria-label={p.kind} />
              <span className={`leading-snug decoration-1 ${off ? "line-through" : "font-medium"}`}>{p.text}</span>
              <span className="meta">{off ? "Stopped" : i < 2 ? "Sent" : "Queued"}</span>
            </li>
          );
        })}
      </ol>
      <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-[15px] font-medium">
        <input type="checkbox" role="switch" checked={replied} onChange={(e) => setReplied(e.target.checked)} className="peer sr-only" />
        <span aria-hidden className="relative h-6 w-11 shrink-0 border border-forest transition-colors after:absolute after:top-[3px] after:left-[3px] after:size-4 after:bg-forest after:transition-transform peer-checked:bg-forest peer-checked:after:translate-x-5 peer-checked:after:bg-terra peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-forest" />
        Homeowner replies on day 1
      </label>
    </div>
  );
}

const hours = ["8 AM", "10 AM", "12 PM", "2 PM", "4 PM"];
/* start and length in hours from 8 AM, on a 10-hour day */
const jobs = [
  { crew: "Crew A", blocks: [{ at: 0, len: 6.5, name: "Tear-off, Oak Street" }] },
  { crew: "Crew B", blocks: [{ at: 0, len: 1.5, name: "Shop" }, { at: 5, len: 4, name: "Gutter job" }] },
];

/** A day board. The inspection slides into the gap in Crew B's morning when it comes into view. */
export function DayPlan() {
  const ref = useRef<HTMLDivElement>(null);
  const set = useInView(ref, { once: true, amount: 0.8 });
  return (
    <div ref={ref} role="img" aria-label="Sample day board for Tuesday. Two crews are booked, and a roof inspection for Dana Whitfield is placed in Crew B's free time at 10 AM." className="lg:-ml-9 lg:border-l lg:border-forest/25 lg:pl-9">
      <div aria-hidden>
        <div className="meta ml-14 grid grid-cols-5 text-moss sm:ml-20">
          {hours.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
        {jobs.map((row, r) => (
          <div key={row.crew} className="mt-2 flex items-center">
            <span className="w-14 shrink-0 text-[13px] font-semibold sm:w-20 sm:text-[14px]">{row.crew}</span>
            <div className="relative h-16 flex-1 bg-[repeating-linear-gradient(to_right,var(--color-stone)_0_1px,transparent_1px_10%)]">
              {row.blocks.map((b) => (
                <span key={b.name} className="absolute inset-y-1 flex items-end overflow-hidden bg-stone p-2 text-[12px] leading-tight sm:text-[13px]" style={{ left: `${b.at * 10}%`, width: `${b.len * 10}%` }}>
                  {b.name}
                </span>
              ))}
              {r === 1 && (
                <span className={`absolute inset-y-1 left-[20%] flex w-[25%] flex-col justify-end bg-forest p-1 text-[11px] leading-tight text-ivory transition-[translate,opacity] duration-1000 ease-out sm:p-2 sm:text-[13px] ${set ? "" : "translate-x-[180%] opacity-0"}`}>
                  <span className="absolute inset-x-0 top-0 h-1 bg-terra" />
                  <span className="font-semibold">Inspection</span>
                  <span className="truncate max-sm:hidden">Dana Whitfield</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const rows = [
  { name: leads[0].name, job: leads[0].job, source: "Google Ads", last: "Texted 8:30 AM", at: 3, next: "Waiting on a day" },
  { name: leads[1].name, job: leads[1].job, source: "Meta Ads", last: "Replied 3:52 PM", at: 2, next: "Offer times" },
  { name: leads[2].name, job: leads[2].job, source: "Landing page", last: "Booked Thu 8:33 AM", at: 4, next: "Fri 9:00 AM" },
  { name: "Tom Okafor", job: "Flashing repair", source: "Google Ads", last: "Came in 7:20 AM", at: 1, next: "Waiting on reply" },
];
const views = { "All leads": () => true, "In conversation": (at: number) => at < 4, "Inspection set": (at: number) => at === 4 };

export function Ledger() {
  const [view, setView] = useState<keyof typeof views>("All leads");
  return (
    <div className="lg:-ml-9 lg:border-l lg:border-forest/25 lg:pl-9">
      <div role="group" aria-label="Filter sample leads" className="flex flex-wrap gap-x-6">
        {(Object.keys(views) as (keyof typeof views)[]).map((v) => (
          <button key={v} type="button" aria-pressed={v === view} onClick={() => setView(v)} className={`min-h-11 border-b-2 text-[15px] transition-colors ${v === view ? "border-terra font-semibold" : "border-transparent text-moss hover:text-forest"}`}>
            {v}
          </button>
        ))}
      </div>
      <ul className="mt-2 min-h-[21rem] border-t border-forest/25 sm:min-h-[16.5rem]">
        {rows
          .filter((r) => views[view](r.at))
          .map((r) => (
            <li key={r.name} className="grid animate-rise grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 border-b border-forest/25 py-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_6rem_minmax(0,1fr)] sm:py-3.5">
              <span className="min-w-0">
                <span className="block truncate font-semibold">{r.name}</span>
                <span className="block truncate text-[14px] text-moss">{r.job}</span>
              </span>
              <span className="meta text-moss max-sm:text-right">
                <span className="block">{r.source}</span>
                <span className="block max-lg:hidden">{r.last}</span>
              </span>
              <span className="flex gap-1" role="img" aria-label={`Step ${r.at + 1} of 5`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className={`h-2.5 w-3.5 ${i <= r.at ? (r.at === 4 ? "bg-sage" : "bg-forest") : "bg-stone"}`} />
                ))}
              </span>
              <span className="flex items-center gap-2 text-[14px] font-medium max-sm:justify-self-end">
                {r.at === 4 ? <Check className="size-4 text-terra-ink" aria-hidden /> : <Dot tone="idle" />}
                {r.next}
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}
