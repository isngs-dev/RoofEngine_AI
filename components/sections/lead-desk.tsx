"use client";

import { BellRing, CalendarCheck, Check, MessagesSquare, Pause, Play, Send, UserRoundPlus } from "lucide-react";
import { useRef, useState } from "react";
import { useAutoplay } from "../ui/motion";
import { Avatar, Bubble, leads, Pill, pipeline, type Tone } from "../ui/product";

const LAST = pipeline.length - 1;
const labels = ["New", "AI replied", "Details in", "Followed up", "Booked"];
const tone = (at: number): Tone => (at === LAST ? "done" : at === 0 ? "alert" : "busy");
const notices = [
  { title: "New inquiry", Icon: UserRoundPlus },
  { title: "AI Sales Assistant replied", Icon: MessagesSquare },
  { title: "Project details captured", Icon: Check },
  { title: "Follow-up sent", Icon: Send },
  { title: "Inspection booked", Icon: CalendarCheck },
];

/** A working lead desk on sample data. It opens mid-conversation, then replays the lead from inquiry to booking until the visitor takes over. */
export function LeadDesk() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const { index: stage, choose, paused, setPaused, playing, reduced } = useAutoplay(ref, pipeline.length, 3400, 2);
  const lead = leads[open];
  const booked = stage === LAST;
  const typing = !booked && lead.thread[stage].from === "homeowner";
  const { title, Icon } = notices[stage];

  return (
    <div ref={ref} role="group" aria-label="Interactive lead desk with sample data" className="relative min-w-0">
      <div className="panel overflow-hidden shadow-float">
        <div className="flex items-center gap-2 py-1 pr-2 pl-4 sm:py-2 sm:pl-5">
          <p className="font-semibold">Lead desk</p>
          <p className="meta ml-auto flex items-center gap-2 text-body">
            <span aria-hidden className={`size-2 rounded-full bg-bright ${playing ? "animate-dot" : ""}`} /> AI Sales Assistant on
          </p>
          {!reduced && (
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play demo" : "Pause demo"} className="grid size-9 shrink-0 place-items-center rounded-lg text-body transition-colors hover:bg-surface hover:text-navy">
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </button>
          )}
        </div>

        {/* Pipeline */}
        <div className="border-b border-line px-4 pb-1 sm:px-5">
          <ol className="grid grid-cols-5 gap-0.5 sm:gap-1.5">
            {pipeline.map((p, i) => (
              <li key={p} className="min-w-0">
                <button type="button" aria-current={i === stage ? "step" : undefined} aria-label={`Show stage ${i + 1}: ${p}`} onClick={() => choose(i)} className="group block min-h-11 w-full text-left">
                  <span aria-hidden className="block h-1.5 overflow-hidden rounded-full bg-surface transition-colors group-hover:bg-line">
                    <span className={`block h-full origin-left rounded-full bg-bright transition-transform duration-500 ease-out ${i <= stage ? "" : "scale-x-0"}`} />
                  </span>
                  <span className={`mt-2 block truncate text-[11px] font-medium sm:text-[13px] ${i === stage ? "text-navy" : "text-body"}`}>{p}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid xl:grid-cols-[12.5rem_minmax(0,1fr)]">
          {/* Queue */}
          <ul className="grid grid-cols-3 gap-1 bg-mist p-1.5 sm:gap-1.5 sm:p-2 max-xl:border-b max-xl:border-line xl:flex xl:flex-col xl:border-r xl:border-line">
            {leads.map((l, i) => {
              const at = i === open ? stage : l.at;
              return (
                <li key={l.name} className="min-w-0">
                  <button
                    type="button"
                    aria-pressed={i === open}
                    onClick={() => {
                      setOpen(i);
                      choose(l.at);
                    }}
                    className={`block w-full rounded-lg px-1.5 py-1.5 text-left sm:px-2 sm:py-2.5 transition-[background-color,box-shadow] duration-200 xl:px-3 ${i === open ? "bg-white shadow-soft ring-1 ring-line" : "hover:bg-surface"}`}
                  >
                    <span className="block truncate text-[13px] font-semibold tracking-tight sm:text-[14px]">{l.name}</span>
                    <span className="mt-0.5 block truncate text-[13px] text-body max-sm:hidden">{l.job}</span>
                    <Pill tone={tone(at)} className="mt-1 max-w-full max-sm:gap-1 max-sm:px-1.5 max-sm:text-[11px] sm:mt-2">
                      {labels[at]}
                    </Pill>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="grid min-w-0 sm:grid-cols-[minmax(0,1fr)_12rem]">
            {/* Conversation. It fills from the top, and once full, new messages push older ones up.
                On phones it takes the height left over, so the whole desk fits on one screen below the site header. */}
            <div key={open} className="flex h-[clamp(13rem,100svh-26rem,24rem)] flex-col sm:h-[28.5rem]">
              <p className="flex items-center gap-3 border-b border-line px-4 py-2.5 max-sm:hidden">
                <Avatar name={lead.name} />
                <span className="min-w-0 truncate text-[14px] font-semibold">{lead.name}</span>
                <span className="ml-auto shrink-0 text-[13px] text-body">{lead.job}</span>
              </p>
              <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden px-4 py-4 max-sm:gap-2 max-sm:mask-[linear-gradient(transparent,#000_1rem)] max-sm:pb-2.5">
                {lead.thread.slice(0, stage + 1).map((msg, i) => (
                  <Bubble key={msg.text} from={msg.from} time={msg.time} className={`shrink-0 animate-rise ${i === stage ? "mb-auto" : ""}`}>
                    {msg.text}
                  </Bubble>
                ))}
              </div>
              <p className="mx-4 mb-3 flex min-h-8 sm:mb-4 sm:min-h-10 items-center gap-2 rounded-lg border border-line px-3 text-[13px] text-body">
                {typing && (
                  <span aria-hidden className="flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="size-1.5 animate-dot rounded-full bg-bright" style={{ animationDelay: `${d * 200}ms` }} />
                    ))}
                  </span>
                )}
                {booked ? "Conversation complete" : typing ? "AI is writing a reply" : "Waiting for homeowner"}
              </p>
            </div>

            {/* Record. Fields fill in as the conversation gives them up. */}
            <dl className="grid grid-cols-2 content-start gap-x-4 border-line px-4 py-3 max-sm:border-t sm:p-4 sm:flex sm:flex-col sm:border-l">
              {[["Source", lead.source, 0], ["Area", lead.area, 0], ...lead.details.map(([k, v]) => [k, v, 2])].map(([k, v, from]) => (
                <div key={k} className="min-w-0 pb-2 max-sm:[&:nth-child(5)]:hidden sm:pb-3.5">
                  <dt className="text-[12px] text-body">{k}</dt>
                  <dd className={`min-h-5 truncate sm:mt-0.5 text-[14px] leading-5 font-medium transition-opacity duration-500 ${stage >= Number(from) ? "" : "opacity-0"}`}>{v}</dd>
                </div>
              ))}
              <div className={`col-span-full rounded-lg px-3 py-2 transition-colors duration-500 max-sm:flex max-sm:items-center max-sm:justify-between sm:mt-auto sm:py-3 ${booked ? "bg-action text-white" : "bg-surface"}`}>
                <dt className={`text-[12px] ${booked ? "" : "text-body"}`}>Inspection</dt>
                <dd className="text-[15px] font-semibold sm:mt-0.5">{booked ? lead.slot : stage === 3 ? "Offering times" : "Not set"}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* The alert the roofer would get on their phone */}
      <div aria-hidden className="absolute -bottom-7 left-6 max-xl:hidden xl:-left-8">
        <div key={`${open}-${stage}`} className="panel flex animate-rise items-center gap-3 rounded-xl py-2.5 pr-5 pl-2.5 shadow-float">
          <span className="relative grid size-9 place-items-center rounded-lg bg-navy text-white">
            <span className="absolute -top-1 -right-1 size-3 rounded-full border-2 border-white bg-orange" />
            <Icon className="size-[1.125rem]" />
          </span>
          <span>
            <span className="block text-[14px] leading-tight font-semibold">{title}</span>
            <span className="text-[13px] text-body">{booked ? `${lead.name}, ${lead.slot}` : lead.name}</span>
          </span>
        </div>
      </div>
      <p className="mt-3 flex items-center justify-end gap-2 text-[13px] text-body">
        <BellRing className="size-3.5 xl:hidden" aria-hidden />
        <span className="xl:hidden">{title}.</span> Sample data
      </p>
    </div>
  );
}
