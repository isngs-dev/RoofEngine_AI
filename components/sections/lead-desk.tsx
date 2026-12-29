"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { useAutoplay } from "../ui/motion";
import { Bubble, Dot, leads, pipeline } from "../ui/product";

const LAST = pipeline.length - 1;
const labels = ["New inquiry", "AI replied", "Details in", "Followed up", "Booked"];

/** A working lead desk on sample data. It opens mid-conversation, then replays the lead from inquiry to booking until the visitor takes over. */
export function LeadDesk() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const { index: stage, choose, paused, setPaused, playing, reduced } = useAutoplay(ref, pipeline.length, 3400, 2);
  const lead = leads[open];
  const booked = stage === LAST;

  return (
    <div ref={ref} role="group" aria-label="Interactive lead desk with sample data" className="flex min-w-0 flex-col border-l border-forest/20 bg-paper max-lg:-ml-[clamp(1.25rem,4vw,3.5rem)] max-lg:border-t max-lg:border-l-0">
      <div className="flex min-h-12 items-center justify-between gap-4 border-b border-forest/20 px-5">
        <p className="font-display text-[15px] font-medium">Lead desk</p>
        <p className="meta flex items-center gap-2 text-moss">
          <Dot tone="hot" live={playing} /> AI Sales Assistant on
        </p>
      </div>

      <div className="grid flex-1 grid-rows-[auto_1fr] xl:grid-cols-[13.5rem_minmax(0,1fr)] xl:grid-rows-1">
        {/* Queue */}
        <ul className="flex border-forest/20 max-xl:border-b xl:flex-col xl:border-r">
          {leads.map((l, i) => {
            const at = i === open ? stage : l.at;
            return (
              <li key={l.name} className="min-w-0 flex-1 border-forest/20 not-last:border-r xl:flex-none xl:border-r-0! xl:border-b">
                <button
                  type="button"
                  aria-pressed={i === open}
                  onClick={() => {
                    setOpen(i);
                    choose(l.at);
                  }}
                  className={`relative block w-full px-3 py-3.5 text-left transition-colors sm:px-5 sm:py-4 ${i === open ? "bg-ivory" : "hover:bg-ivory/60"}`}
                >
                  <span aria-hidden className={`absolute inset-y-0 left-0 w-[3px] bg-terra transition-transform duration-300 ${i === open ? "" : "scale-y-0"}`} />
                  <span className="block truncate text-[14px] font-semibold">{l.name}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-moss max-sm:hidden">{l.job}</span>
                  <span className="meta mt-2 flex items-center gap-2 text-moss">
                    <Dot tone={at === 0 ? "hot" : at === LAST ? "sage" : "idle"} />
                    <span className="truncate">{labels[at]}</span>
                  </span>
                </button>
              </li>
            );
          })}
          <li className="mt-auto px-5 py-4 max-xl:hidden">
            <p className="meta text-moss">Next inspection</p>
            <p className="mt-1 text-[14px] leading-snug font-semibold">{leads[2].slot}</p>
            <p className="text-[13px] text-moss">{leads[2].name}</p>
          </li>
        </ul>

        <div className="grid min-w-0 sm:grid-cols-[minmax(0,1fr)_12.5rem] xl:grid-cols-[minmax(0,1fr)_14rem]">
          {/* Conversation. New messages push older ones up, so the page itself never moves. */}
          <div key={open} className="flex h-[24rem] flex-col sm:h-[28rem] lg:h-auto lg:min-h-[29rem]">
            <p className="flex items-baseline justify-between gap-4 border-b border-stone px-5 py-3">
              <span className="truncate font-display text-xl tracking-tight">{lead.name}</span>
              <span className="shrink-0 text-[13px] text-moss">{lead.job}</span>
            </p>
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-3.5 overflow-hidden px-5 pb-5">
            {lead.thread.slice(0, stage + 1).map((msg) => (
              <Bubble key={msg.text} from={msg.from} time={msg.time} className="animate-rise shrink-0">
                {msg.text}
              </Bubble>
            ))}
            </div>
          </div>

          {/* Record. Fields fill in as the conversation gives them up. */}
          <dl className="grid grid-cols-2 border-forest/20 max-sm:border-t sm:flex sm:flex-col sm:border-l">
            {[["Source", lead.source, 0], ["Area", lead.area, 0], ...lead.details.map(([k, v]) => [k, v, 2])].map(([k, v, from]) => (
              <div key={k} className="min-w-0 border-b border-stone px-5 py-2.5 max-sm:[&:nth-child(5)]:hidden sm:py-3">
                <dt className="meta text-moss">{k}</dt>
                <dd className={`mt-0.5 min-h-5 text-[14px] leading-5 font-semibold transition-opacity duration-500 max-sm:truncate ${stage >= Number(from) ? "" : "opacity-0"}`}>{v}</dd>
              </div>
            ))}
            <div className={`col-span-full px-5 py-3.5 transition-colors duration-500 sm:mt-auto sm:border-t sm:border-stone sm:py-5 ${booked ? "bg-sage" : ""}`}>
              <dt className={`meta ${booked ? "" : "text-moss"}`}>Inspection</dt>
              <dd className="mt-0.5 font-display text-lg font-medium">{booked ? lead.slot : stage === 3 ? "Offering times" : "Not set"}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Pipeline */}
      <div className="flex items-stretch border-t border-forest/20">
        <ol className="grid flex-1 grid-cols-5">
          {pipeline.map((p, i) => (
            <li key={p}>
              <button type="button" aria-current={i === stage ? "step" : undefined} aria-label={`Show stage ${i + 1}: ${p}`} onClick={() => choose(i)} className="group relative block min-h-13 w-full text-left sm:px-4">
                <span aria-hidden className={`absolute inset-x-0 -top-px h-[3px] origin-left bg-terra transition-transform duration-500 ${i <= stage ? "" : "scale-x-0"}`} />
                <span className={`meta block truncate max-sm:text-center max-sm:text-[11px] ${i === stage ? "text-forest" : "text-moss group-hover:text-forest"}`}>{p}</span>
              </button>
            </li>
          ))}
        </ol>
        {!reduced && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play demo" : "Pause demo"} className="grid w-10 shrink-0 sm:w-12 place-items-center border-l border-forest/20 hover:bg-ivory">
            {paused ? <Play className="size-4" strokeWidth={1.75} /> : <Pause className="size-4" strokeWidth={1.75} />}
          </button>
        )}
      </div>
      <p className="border-t border-forest/20 bg-ivory px-5 py-2.5 text-[13px] text-moss">Sample data. Pick a lead or a stage to explore.</p>
    </div>
  );
}
