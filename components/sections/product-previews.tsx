"use client";

import { useInView } from "framer-motion";
import { Ban, Check, Clock, Mail, MessageSquare, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { Avatar, leads, Pill } from "../ui/product";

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
    <div className="mt-6 flex flex-1 flex-col">
      <div className="flex h-[20rem] flex-1 flex-col justify-end gap-2.5 overflow-hidden rounded-xl bg-white/7 p-4 sm:p-5" aria-live="polite">
        <p className="self-end rounded-xl rounded-br-sm bg-action px-3.5 py-2 text-[14px] font-medium">Hi, I need someone to look at my roof.</p>
        <p className="self-start rounded-xl rounded-bl-sm bg-white/12 px-3.5 py-2 text-[14px] text-white/85">Happy to help. A few quick questions first.</p>
        {answers.map((a, i) => (
          <div key={questions[i].field} className="contents">
            <p className="self-start rounded-xl rounded-bl-sm bg-white/12 px-3.5 py-2 text-[14px] text-white/85">{questions[i].ask}</p>
            <p className="self-end rounded-xl rounded-br-sm bg-action px-3.5 py-2 text-[14px] font-medium">{a}</p>
          </div>
        ))}
        <div key={answers.length} className="mt-1 animate-rise">
          <p className="w-fit rounded-xl rounded-bl-sm bg-white px-4 py-3 text-[16px] leading-snug font-semibold text-navy">{q ? q.ask : "Thanks. That's what we need to line up an inspection."}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {q ? (
              q.answers.map((a) => (
                <button key={a} type="button" onClick={() => setAnswers([...answers, a])} className="min-h-11 rounded-lg border border-white/40 px-4 text-[15px] font-medium transition-colors hover:border-white hover:bg-white hover:text-navy">
                  {a}
                </button>
              ))
            ) : (
              <button type="button" onClick={() => setAnswers([])} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-4 text-[15px] font-medium transition-colors hover:bg-white hover:text-navy">
                <RotateCcw className="size-4" aria-hidden /> Start again
              </button>
            )}
          </div>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        {questions.map((item, i) => (
          <div key={item.field} className={`border-t-2 pt-2.5 transition-colors duration-300 ${answers[i] ? "border-bright" : "border-white/20"}`}>
            <dt className="text-[13px] text-white/75">{item.field}</dt>
            <dd className="mt-0.5 min-h-10 text-[14px] leading-5 font-semibold">{answers[i] && <span className="block animate-rise">{answers[i]}</span>}</dd>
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
    <div className="mt-6 flex flex-1 flex-col">
      <ol className="relative flex flex-1 flex-col justify-between gap-3">
        <span aria-hidden className="absolute inset-y-6 left-[1.1875rem] w-0.5 bg-[#c9dcf5]" />
        {plan.map((p, i) => {
          const off = replied && i > 1;
          const sent = i < 2;
          const Icon = off ? Ban : p.kind === "Email" ? Mail : MessageSquare;
          return (
            <li key={p.day} className="relative flex items-center gap-3">
              <span className={`grid size-10 shrink-0 place-items-center rounded-full border-4 border-surface transition-colors duration-300 ${sent ? "bg-action text-white" : "bg-white text-blue"}`}>
                <Icon className="size-4" aria-label={p.kind} />
              </span>
              <span className={`flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl px-4 py-3 transition-[background-color,box-shadow] duration-300 ${off ? "border border-dashed border-edge/60" : "border border-transparent bg-white shadow-soft"}`}>
                <span className="min-w-0">
                  <span className="block text-[13px] text-body">
                    {p.day}, {p.kind.toLowerCase()}
                  </span>
                  <span className={`block text-[15px] leading-snug font-medium ${off ? "text-body line-through" : ""}`}>{p.text}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-[13px] font-medium text-body">
                  {!off && (sent ? <Check className="size-3.5 text-action" aria-hidden /> : <Clock className="size-3.5" aria-hidden />)}
                  <span>{off ? "Stopped" : sent ? "Sent" : "Queued"}</span>
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-[15px] font-medium">
        <input type="checkbox" role="switch" checked={replied} onChange={(e) => setReplied(e.target.checked)} className="peer sr-only" />
        <span aria-hidden className="relative h-6 w-11 shrink-0 rounded-full bg-edge transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-action peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-bright" />
        Homeowner replies on day 1
      </label>
    </div>
  );
}

const hours = ["8 AM", "10 AM", "12 PM", "2 PM", "4 PM"];
/* start and length in hours from 8 AM, on a 10-hour day */
const crews = [
  { crew: "Crew A", blocks: [{ at: 0, len: 6.5, name: "Tear-off, Oak Street" }] },
  { crew: "Crew B", blocks: [{ at: 0, len: 1.5, name: "Shop" }, { at: 5, len: 4, name: "Gutter job" }] },
];

/** A day calendar. The inspection drops into the gap in Crew B's morning when it comes into view. */
export function DayPlan() {
  const ref = useRef<HTMLDivElement>(null);
  const set = useInView(ref, { once: true, amount: 0.7 });
  return (
    <div ref={ref} role="img" aria-label="Sample day calendar for Tuesday. Two crews are booked, and a roof inspection for Dana Whitfield is placed in Crew B's free time at 10 AM." className="mt-6 flex flex-1 flex-col">
      <div aria-hidden className="flex flex-1 flex-col">
        <div className="grid grid-cols-[3.25rem_1fr_1fr] gap-x-2 pb-2 text-[13px] font-semibold">
          <span className="text-body">Tue 13</span>
          <span>Crew A</span>
          <span>Crew B</span>
        </div>
        <div className="grid min-h-72 flex-1 grid-cols-[3.25rem_1fr_1fr] gap-x-2 bg-[repeating-linear-gradient(to_bottom,var(--color-line)_0_1px,transparent_1px_20%)]">
          <div className="grid grid-rows-5 text-[12px] text-body">
            {hours.map((h) => (
              <span key={h} className="pt-1.5">
                {h}
              </span>
            ))}
          </div>
          {crews.map((c, i) => (
            <div key={c.crew} className="relative">
              {c.blocks.map((b) => (
                <span key={b.name} className="absolute inset-x-0 rounded-lg bg-surface px-3 py-1.5 text-[13px] leading-tight text-blue" style={{ top: `calc(${b.at * 10}% + 3px)`, height: `calc(${b.len * 10}% - 5px)` }}>
                  {b.name}
                </span>
              ))}
              {i === 1 && (
                <span className={`absolute inset-x-0 top-[calc(20%+3px)] h-[calc(25%-5px)] rounded-lg bg-action px-3 py-2 text-[13px] leading-tight tracking-tight text-white shadow-float transition-[translate,opacity] duration-700 ease-out ${set ? "" : "translate-y-24 opacity-0"}`}>
                  <span className="block font-semibold">Inspection</span>
                  <span className="block truncate">Dana Whitfield</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const rows = [
  { name: leads[0].name, job: leads[0].job, source: "Google Ads", at: 3, next: "Waiting on a day" },
  { name: leads[1].name, job: leads[1].job, source: "Meta Ads", at: 2, next: "Offer times" },
  { name: leads[2].name, job: leads[2].job, source: "Landing page", at: 4, next: "Fri 9:00 AM" },
  { name: "Tom Okafor", job: "Flashing repair", source: "Google Ads", at: 1, next: "Waiting on reply" },
];
const views = { "All leads": () => true, "In conversation": (at: number) => at < 4, "Inspection set": (at: number) => at === 4 };

/** The window runs off the corner of its panel. */
export function Ledger() {
  const [view, setView] = useState<keyof typeof views>("All leads");
  return (
    <div className="mt-6 flex-1 rounded-tl-xl border-t border-l border-line bg-white shadow-float">
      <div role="group" aria-label="Filter sample leads" className="flex gap-1 border-b border-line px-2 py-2 sm:px-3">
        {(Object.keys(views) as (keyof typeof views)[]).map((v) => (
          <button key={v} type="button" aria-pressed={v === view} onClick={() => setView(v)} className={`min-h-10 rounded-lg px-2.5 text-[13px] font-medium transition-colors sm:px-3 sm:text-[14px] ${v === view ? "bg-surface text-navy" : "text-body hover:bg-mist hover:text-navy"}`}>
            {v}
          </button>
        ))}
      </div>
      <ul className="min-h-[19rem]">
        {rows
          .filter((r) => views[view](r.at))
          .map((r) => (
            <li key={r.name} className="grid animate-rise grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-b border-line px-4 py-3.5 transition-colors last:border-b-0 hover:bg-mist sm:grid-cols-[minmax(0,1.5fr)_minmax(0,0.9fr)_4.5rem_minmax(0,1.2fr)] sm:px-5">
              <span className="flex min-w-0 items-center gap-3">
                <Avatar name={r.name} className="size-9 text-[12px] max-sm:hidden lg:max-xl:hidden" />
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-semibold">{r.name}</span>
                  <span className="block truncate text-[13px] text-body">{r.job}</span>
                </span>
              </span>
              <span className="truncate text-[13px] text-body max-sm:hidden">{r.source}</span>
              <span className="flex gap-0.5 max-sm:hidden" role="img" aria-label={`Step ${r.at + 1} of 5`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= r.at ? "bg-bright" : "bg-line"}`} />
                ))}
              </span>
              <span className="justify-self-end sm:justify-self-start">
                <Pill tone={r.at === 4 ? "done" : r.at === 2 ? "alert" : "busy"}>{r.next}</Pill>
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}
