"use client";

import { Check, Mail, MessageSquare, Search } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { HouseFront } from "../ui/house";
import { Avatar, Bubble, leads, Mock } from "../ui/product";

const lead = leads[0];

/** Parts of a scene arrive in order once it is on screen. */
const arrive = (on: boolean) => `arrive transition-[opacity,translate] duration-500 ease-out ${on ? "" : "translate-y-3 opacity-0"}`;
const after = (ms: number, on: boolean): CSSProperties => ({ transitionDelay: on ? `${ms}ms` : "0ms" });

const week = [
  ["M", 38, 10],
  ["T", 52, 16],
  ["W", 46, 14],
  ["T", 70, 24],
  ["F", 64, 22],
  ["S", 88, 34],
  ["S", 78, 30],
] as const;

export function AdScene({ on }: { on: boolean }) {
  return (
    <Mock label="Sample campaign: a Google search ad for roof replacement, a Meta ad showing a house, and a week of clicks and inquiries." className="grid h-full content-center gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.85fr)_minmax(0,1fr)] lg:items-center lg:gap-6 lg:p-9">
      <div className={`panel p-4 shadow-soft sm:p-6 ${arrive(on)}`}>
        <p className="flex items-center gap-3 rounded-full border border-line px-4 py-2.5 text-[15px]">
          <Search className="size-4 text-action" /> roof replacement franklin tn
        </p>
        <p className="mt-4 text-[13px] text-body sm:mt-5">
          <span className="font-semibold text-navy">Sponsored</span> yourroofingcompany.com
        </p>
        <p className="mt-1.5 text-[19px] leading-snug font-semibold tracking-tight text-blue">Roof Replacement in Franklin</p>
        <p className="mt-1.5 text-[14px] leading-snug text-body">Storm damage or an aging roof? Request an inspection.</p>
      </div>
      <div className={`panel overflow-hidden shadow-soft max-lg:hidden ${arrive(on)}`} style={after(150, on)}>
        <p className="px-4 py-3 text-[13px]">
          <span className="block font-semibold">Your Roofing Company</span>
          <span className="text-body">Sponsored</span>
        </p>
        <div className="overflow-hidden bg-surface pt-3">
          <HouseFront className="h-40 w-full" />
        </div>
        <p className="flex items-center justify-between gap-3 px-4 py-3 text-[14px] font-semibold">
          Is your roof ready? <span className="shrink-0 rounded-md bg-action px-2.5 py-1.5 text-[12px] text-white">Learn more</span>
        </p>
      </div>
      <div className={`panel p-4 shadow-soft sm:p-6 ${arrive(on)}`} style={after(300, on)}>
        <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[13px] text-body">
          <span className="text-[15px] font-semibold text-navy">This week</span>
          <span className="flex gap-3">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#c9dcf5]" /> Clicks
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-action" /> Inquiries
            </span>
          </span>
        </p>
        <div className="mt-4 grid h-28 grid-cols-7 gap-2 sm:h-36 lg:h-44">
          {week.map(([d, clicks, inq], i) => (
            <div key={i} className="flex flex-col">
              <div className="relative flex-1">
                <span className={`absolute inset-x-0 bottom-0 origin-bottom rounded-md bg-[#c9dcf5] transition-transform duration-500 ease-out ${on ? "" : "scale-y-0"}`} style={{ height: `${clicks}%`, ...after(400 + i * 50, on) }} />
                <span className={`absolute inset-x-0 bottom-0 origin-bottom rounded-md bg-action transition-transform duration-500 ease-out ${on ? "" : "scale-y-0"}`} style={{ height: `${inq}%`, ...after(550 + i * 50, on) }} />
              </div>
              <span className="mt-1.5 text-center text-[12px] text-body">{d}</span>
            </div>
          ))}
        </div>
      </div>
    </Mock>
  );
}

export function LandingScene({ on }: { on: boolean }) {
  return (
    <Mock label="Sample roofing landing page. A homeowner fills in the inquiry form and the inquiry is captured." className="flex h-full flex-col p-4 pb-0 sm:p-6 sm:pb-0 lg:px-24 lg:pt-9">
      <div className={`relative flex flex-1 flex-col overflow-hidden rounded-t-2xl border border-b-0 border-line bg-white shadow-float ${arrive(on)}`}>
        <div className="flex h-10 shrink-0 items-center gap-4 border-b border-line px-4">
          <span className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2.5 rounded-full bg-line" />
            ))}
          </span>
          <span className="min-w-0 truncate rounded-md bg-mist px-3 py-1 text-[12px] text-body">yourroofingcompany.com/inspection</span>
        </div>
        <div className="grid flex-1 max-lg:grid-rows-[7.5rem_1fr] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="relative overflow-hidden bg-surface p-5 lg:p-8">
            <HouseFront className="absolute inset-x-0 bottom-0 h-[62%] w-full max-lg:left-1/4" />
            <p className="relative text-[clamp(1.25rem,1rem+1vw,1.875rem)] leading-[1.1] font-bold tracking-[-0.03em] max-lg:max-w-[8em]">Find out what your roof needs.</p>
          </div>
          <div className="p-5 lg:px-8 lg:py-6">
            <p className="font-semibold">Request a roof inspection</p>
            {[
              ["Name", lead.name],
              ["What's going on?", "Lost shingles in the storm"],
              ["Property location", lead.area],
            ].map(([k, v], i) => (
              <div key={k} className="mt-2.5 rounded-lg border border-line px-3 py-1.5">
                <p className="text-[12px] text-body">{k}</p>
                <p className={`truncate text-[14px] font-medium transition-[clip-path] duration-500 ease-linear ${on ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`} style={after(400 + i * 500, on)}>
                  {v}
                </p>
              </div>
            ))}
            <p className="mt-3 rounded-lg bg-action py-2.5 text-center text-[14px] font-semibold text-white">Send request</p>
          </div>
        </div>
        <div className={`absolute bottom-3 flex max-lg:inset-x-5 items-center gap-3 rounded-xl bg-navy py-2.5 pr-5 pl-2.5 text-[14px] text-white shadow-float lg:bottom-6 lg:left-6 ${arrive(on)}`} style={after(2100, on)}>
          <span className="grid size-8 place-items-center rounded-lg bg-action">
            <Check className="size-4" />
          </span>
          <span className="leading-tight">
            <span className="block font-semibold">Inquiry captured</span>
            <span className="text-[13px] text-white/80">Sent to your lead desk</span>
          </span>
        </div>
      </div>
    </Mock>
  );
}

export function ChatScene({ on }: { on: boolean }) {
  return (
    <Mock label="Sample conversation. The AI Sales Assistant replies to a homeowner's message, asks about leaks and roof age, and records the project details." className="grid h-full max-lg:grid-rows-[1fr_auto] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="flex flex-col justify-center gap-3 bg-white px-4 py-3 lg:gap-4 sm:px-8 lg:px-14">
        {lead.thread.slice(0, 3).map((msg, i) => (
          <div key={msg.text} className={`flex flex-col ${arrive(on)}`} style={after(150 + i * 750, on)}>
            <Bubble from={msg.from} time={msg.time}>
              {msg.text}
            </Bubble>
          </div>
        ))}
      </div>
      <div className="flex flex-col justify-center border-line p-4 max-lg:border-t sm:px-8 lg:border-l lg:p-10">
        <p className="flex items-center gap-3 font-semibold">
          <Avatar name={lead.name} /> {lead.name}
        </p>
        <div className="mt-3 max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-5 lg:mt-5">
          {[["Property", lead.area], ...lead.details].map(([k, v], i) => (
            <div key={k} className="border-t border-line py-1.5 text-[13px] lg:flex lg:items-baseline lg:justify-between lg:gap-4 lg:py-3 lg:text-[14px]">
              <span className="text-body">{k}</span>
              <span className={`font-semibold max-lg:block ${arrive(on)}`} style={after(i < 1 ? 250 : 1900 + i * 180, on)}>
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Mock>
  );
}

const sequence = [
  { when: "Sun 6:12 PM", kind: "Text", body: "Hi Dana, thanks for reaching out about your roof.", status: "Delivered" },
  { when: "Mon 8:30 AM", kind: "Email", body: "Here are the times we have open this week.", status: "Opened" },
  { when: "Mon 8:41 AM", kind: "Reply", body: "Tuesday morning works.", status: "Homeowner replied" },
  { when: "Wed 9:00 AM", kind: "Text", body: "Still thinking it over? Happy to help.", status: "Not needed" },
];

export function FollowUpScene({ on }: { on: boolean }) {
  return (
    <Mock label="Sample follow-up sequence. A text and an email go out automatically, the homeowner replies, and the last message is cancelled." className="relative grid h-full content-center gap-2 p-3 sm:p-6 lg:grid-cols-4 lg:gap-4 lg:p-9">
      <span className="absolute top-1/2 right-0 left-0 h-0.5 bg-[#c9dcf5] max-lg:hidden" />
      {sequence.map((s, i) => {
        const reply = s.kind === "Reply";
        const off = s.status === "Not needed";
        return (
          <div key={i} className={`relative lg:odd:-translate-y-6 lg:even:translate-y-6`}>
            <div className={`rounded-xl p-3.5 text-[14px] leading-snug lg:p-5 ${reply ? "bg-action text-white shadow-float" : off ? "border border-dashed border-edge bg-mist text-body" : "panel shadow-soft"} ${arrive(on)}`} style={after(150 + i * 550, on)}>
              <p className="flex items-center gap-2 text-[13px] font-semibold">
                {s.kind === "Email" ? <Mail className="size-4" /> : <MessageSquare className="size-4" />}
                {reply ? lead.name : s.kind}
                <span className={`ml-auto font-medium ${reply ? "" : "text-body"}`}>{s.when}</span>
              </p>
              <p className={`mt-2 lg:mt-4 lg:min-h-10 lg:text-[15px] ${off ? "line-through" : ""}`}>{s.body}</p>
              <p className={`mt-2 text-[13px] font-medium lg:mt-5 lg:border-t lg:pt-3 ${reply ? "lg:border-white/30" : "text-body lg:border-line"}`}>{s.status}</p>
            </div>
          </div>
        );
      })}
    </Mock>
  );
}

const days = ["Mon 12", "Tue 13", "Wed 14", "Thu 15", "Fri 16"];
const times = ["8:00", "10:00", "1:30", "3:00"];
const suffix = (t: string) => `${t} ${t === "8:00" || t === "10:00" ? "AM" : "PM"}`;
const busy = new Set(["0-0", "0-1", "1-0", "1-3", "2-1", "3-0", "3-2", "4-2", "4-3"]);

export function CalendarScene({ on }: { on: boolean }) {
  const [slot, setSlot] = useState("1-1");
  const [d, t] = slot.split("-").map(Number);
  return (
    <div role="group" aria-label="Sample inspection calendar" className="grid h-full max-lg:grid-rows-[1fr_auto] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="grid grid-cols-5 gap-1.5 bg-white p-3 sm:gap-2 sm:p-6 lg:p-8">
        {days.map((day, di) => (
          <div key={day} className="flex min-w-0 flex-col gap-1.5 sm:gap-2">
            <p className="pb-1 text-center text-[13px] text-body">
              {day.slice(0, 3)} <span className="block text-[16px] font-semibold text-navy">{day.slice(4)}</span>
            </p>
            {times.map((time, ti) => {
              const id = `${di}-${ti}`;
              const picked = id === slot;
              return busy.has(id) ? (
                <span key={id} className="grid min-h-11 flex-1 place-items-center rounded-lg bg-mist text-[12px] text-body">
                  <span className="max-sm:sr-only">Booked</span>
                </span>
              ) : (
                <button
                  key={id}
                  type="button"
                  aria-pressed={picked}
                  aria-label={`${day}, ${suffix(time)}`}
                  onClick={() => setSlot(id)}
                  className={`min-h-11 flex-1 rounded-lg text-[13px] font-semibold transition-[background-color,color,box-shadow] duration-200 sm:text-[14px] ${picked ? "bg-action text-white shadow-[0_6px_16px_-6px_rgb(44_107_219/0.8)]" : "text-blue ring-1 ring-[#b9cfee] ring-inset hover:bg-surface"}`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex flex-col justify-center border-line p-4 max-lg:border-t sm:px-6 lg:border-l lg:p-10" aria-live="polite">
        <div key={slot} className={arrive(on)} style={after(300, on)}>
          <p className="flex items-center gap-2 text-[14px] font-semibold text-blue">
            <span className="grid size-6 place-items-center rounded-full bg-action text-white">
              <Check className="size-3.5" aria-hidden />
            </span>
            Inspection scheduled
          </p>
          <p className="mt-2 text-[clamp(1.375rem,1.2rem+0.8vw,1.875rem)] leading-tight font-bold tracking-[-0.03em] lg:mt-4">
            {days[d]}, {suffix(times[t])}
          </p>
          <p className="mt-1 text-[15px] text-body">
            {lead.name}, {lead.area}
          </p>
        </div>
        <p className="mt-3 text-[14px] text-body lg:mt-6 lg:border-t lg:border-line lg:pt-4">Try another open time.</p>
      </div>
    </div>
  );
}
