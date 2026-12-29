"use client";

import { Check, Mail, MessageSquare, Search } from "lucide-react";
import { type CSSProperties, type ReactNode, useState } from "react";
import { HouseFront } from "../ui/house";
import { Bubble, Dot, leads, Mock } from "../ui/product";

const lead = leads[0];

/** Parts of a scene arrive in order while it is on screen. */
const arrive = (on: boolean) => `transition-[opacity,translate] duration-700 ease-out ${on ? "" : "translate-y-3 opacity-0"}`;
const after = (ms: number, on: boolean): CSSProperties => ({ transitionDelay: on ? `${ms}ms` : "0ms" });

function Sheet({ className = "", style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`bg-paper text-forest ${className}`} style={style}>
      {children}
    </div>
  );
}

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
    <Mock label="Sample campaign: a Google search ad for roof replacement, a Meta ad showing a house, and a week of clicks and inquiries." className="grid h-full gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)_minmax(0,0.9fr)] lg:gap-0 lg:p-0">
      <div className="flex flex-col justify-center lg:p-10">
        <Sheet className={`p-5 sm:p-6 ${arrive(on)}`}>
          <p className="flex items-center gap-3 border border-stone px-4 py-2.5 text-[15px]">
            <Search className="size-4 text-moss" /> roof replacement franklin tn
          </p>
          <p className="mt-6 text-[13px] font-semibold">Sponsored</p>
          <p className="mt-1 text-[13px] text-moss">yourroofingcompany.com</p>
          <p className="mt-1.5 font-display text-xl leading-tight font-medium tracking-tight">Roof Replacement in Franklin | Your Roofing Company</p>
          <p className="mt-2 text-[14px] leading-snug text-moss">Storm damage or an aging roof? Tell us about your project and request an inspection.</p>
          <div className="mt-5 space-y-2 border-t border-stone pt-5 max-lg:hidden">
            <span className="block h-2 w-2/5 bg-stone" />
            <span className="block h-2 w-4/5 bg-stone/60" />
          </div>
        </Sheet>
      </div>
      <div className="flex flex-col justify-end lg:pr-8">
        <Sheet className={arrive(on)} style={after(200, on)}>
          <p className="px-4 pt-3.5 pb-3 text-[13px]">
            <span className="block font-semibold">Your Roofing Company</span>
            <span className="text-moss">Sponsored</span>
          </p>
          <div className="overflow-hidden bg-stone pt-3">
            <HouseFront className="h-44 w-full lg:h-48" />
          </div>
          <p className="flex items-center justify-between gap-3 px-4 py-3.5 text-[14px] font-semibold">
            Is your roof ready for the next storm? <span className="shrink-0 bg-stone px-2.5 py-1.5 text-[12px]">Learn more</span>
          </p>
        </Sheet>
      </div>
      <div className={`flex flex-col text-ivory max-lg:pt-4 lg:border-l lg:border-ivory/20 lg:p-8 ${arrive(on)}`} style={after(400, on)}>
        <p className="font-display text-lg">Campaign week</p>
        <p className="meta mt-3 flex gap-4 text-ivory/75">
          <span className="flex items-center gap-2">
            <span className="size-2 bg-sage" /> Clicks
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 bg-terra" /> Inquiries
          </span>
        </p>
        <div className="mt-6 grid h-36 grid-cols-7 gap-2 lg:h-auto lg:flex-1">
          {week.map(([d, clicks, inq], i) => (
            <div key={i} className="flex flex-col">
              <div className="relative flex-1">
                <span className={`absolute inset-x-0 bottom-0 origin-bottom bg-sage transition-transform duration-700 ease-out ${on ? "" : "scale-y-0"}`} style={{ height: `${clicks}%`, ...after(500 + i * 60, on) }} />
                <span className={`absolute inset-x-0 bottom-0 origin-bottom bg-terra transition-transform duration-700 ease-out ${on ? "" : "scale-y-0"}`} style={{ height: `${inq}%`, ...after(700 + i * 60, on) }} />
              </div>
              <span className="meta mt-2 text-center text-ivory/75">{d}</span>
            </div>
          ))}
        </div>
        <p className="meta mt-4 text-ivory/65">Sample data</p>
      </div>
    </Mock>
  );
}

export function LandingScene({ on }: { on: boolean }) {
  return (
    <Mock label="Sample roofing landing page. A homeowner fills in the inquiry form and the inquiry is captured." className="flex h-full flex-col p-4 sm:p-6 lg:px-16 lg:pt-10 lg:pb-0">
      <Sheet className={`relative flex flex-1 flex-col ${arrive(on)}`}>
        <div className="flex h-10 items-center gap-4 border-b border-stone px-4">
          <span className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2 border border-forest/40" />
            ))}
          </span>
          <span className="meta min-w-0 truncate text-moss">yourroofingcompany.com/inspection</span>
        </div>
        <div className="grid flex-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="relative flex min-h-64 flex-col overflow-hidden bg-stone p-6 lg:p-9">
            <HouseFront className="absolute inset-x-0 bottom-0 h-[66%] w-full" />
            <p className="relative font-display text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-[1.05] font-medium tracking-tight">Find out what your roof needs.</p>
          </div>
          <div className="p-6 lg:px-9 lg:py-8">
            <p className="font-display text-lg font-medium">Request a roof inspection</p>
            {[
              ["Name", lead.name],
              ["What's going on?", "Lost shingles in the storm"],
              ["Property location", lead.area],
            ].map(([k, v], i) => (
              <div key={k} className="mt-3.5 border-b border-forest/50 pb-1.5">
                <p className="text-[12px] text-moss">{k}</p>
                <p className={`mt-0.5 truncate text-[15px] font-medium transition-[clip-path] duration-700 ease-linear ${on ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`} style={after(500 + i * 650, on)}>
                  {v}
                </p>
              </div>
            ))}
            <p className="mt-6 bg-forest py-3 text-center text-[14px] font-semibold text-ivory">Send request</p>
          </div>
        </div>
        <div className={`flex items-center gap-4 bg-sage px-5 py-3.5 text-[14px] lg:absolute lg:top-5 lg:-right-8 lg:pr-8 ${arrive(on)}`} style={after(2700, on)}>
          <span className="grid size-7 place-items-center bg-forest text-ivory">
            <Check className="size-4" />
          </span>
          <span>
            <span className="block font-semibold">Inquiry captured</span>
            Sent to your lead desk
          </span>
        </div>
      </Sheet>
    </Mock>
  );
}

export function ChatScene({ on }: { on: boolean }) {
  return (
    <Mock label="Sample conversation. The AI Sales Assistant replies to a homeowner's message, asks about leaks and roof age, and records the project details." className="grid h-full lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <Sheet className="flex flex-col justify-center gap-4 px-5 py-7 sm:px-8 lg:px-14">
        {lead.thread.slice(0, 3).map((msg, i) => (
          <div key={msg.text} className={`flex flex-col ${arrive(on)}`} style={after(200 + i * 900, on)}>
            <Bubble from={msg.from} time={msg.time}>
              {msg.text}
            </Bubble>
          </div>
        ))}
      </Sheet>
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">
        <p className="font-display text-lg">Written to the job record</p>
        <div className="mt-4 border-t border-ivory/25">
          {[["Homeowner", lead.name], ["Property", lead.area], ...lead.details].map(([k, v], i) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b border-ivory/25 py-3">
              <span className="meta text-ivory/75">{k}</span>
              <span className={`text-right text-[15px] font-medium ${arrive(on)}`} style={after(i < 2 ? 300 : 2300 + i * 200, on)}>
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
  { day: "Sunday", time: "6:12 PM", kind: "Text", body: "Hi Dana, thanks for reaching out about your roof.", status: "Delivered" },
  { day: "Monday", time: "8:30 AM", kind: "Email", subject: "Your roof inspection", body: "Here are the times we have open this week.", status: "Opened" },
  { day: "Monday", time: "8:41 AM", kind: "Reply", body: "Tuesday morning works.", status: "Homeowner replied" },
  { day: "Wednesday", time: "9:00 AM", kind: "Text", body: "Still thinking it over? Happy to help.", status: "Not needed" },
];

export function FollowUpScene({ on }: { on: boolean }) {
  return (
    <Mock label="Sample follow-up sequence. A text and an email go out automatically, the homeowner replies, and the last message is cancelled." className="grid h-full sm:grid-cols-2 lg:grid-cols-4">
      {sequence.map((s, i) => {
        const reply = s.kind === "Reply";
        const off = s.status === "Not needed";
        return (
          <div key={i} className="flex flex-col border-ivory/20 p-6 max-lg:border-t sm:max-lg:odd:border-r lg:p-8 lg:not-first:border-l">
            <p className="font-display text-lg">{s.day}</p>
            <p className="meta mt-1 text-ivory/75">{s.time}</p>
            {/* Each message sits a little lower than the last, like a descending call list. */}
            <div className={`mt-5 lg:mt-[calc(1.5rem+var(--i)*1.75rem)] ${arrive(on)}`} style={{ "--i": i, ...after(200 + i * 650, on) } as CSSProperties}>
              <div className={`p-4 text-[14px] leading-snug ${reply ? "bg-sage text-forest" : off ? "border border-dashed border-ivory/50 text-ivory/70" : "bg-paper text-forest"}`}>
                <p className="mb-2 flex items-center gap-2 text-[12px] font-semibold">
                  {s.kind === "Email" ? <Mail className="size-3.5" /> : <MessageSquare className="size-3.5" />}
                  {reply ? lead.name : s.kind}
                </p>
                {s.subject && <p className="mb-1 font-semibold">{s.subject}</p>}
                <p className={off ? "line-through" : ""}>{s.body}</p>
              </div>
              <p className="meta mt-2.5 flex items-center gap-2 text-ivory/80">
                <Dot tone={reply ? "hot" : off ? "idle" : "sage"} /> {s.status}
              </p>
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
    <div role="group" aria-label="Sample inspection calendar" className="grid h-full lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <Sheet className="flex flex-col p-3 sm:p-6 lg:p-8">
        <div className="grid flex-1 grid-cols-5 gap-1.5 sm:gap-2">
          {days.map((day, di) => (
            <div key={day} className="flex min-w-0 flex-col gap-1.5 sm:gap-2">
              <p className="pb-1 text-[13px] font-semibold sm:text-[14px]">
                <span className="block sm:inline">{day.slice(0, 3)}</span> <span className="font-normal text-moss">{day.slice(4)}</span>
              </p>
              {times.map((time, ti) => {
                const id = `${di}-${ti}`;
                const full = busy.has(id);
                const picked = id === slot;
                return full ? (
                  <span key={id} className="flex min-h-14 flex-1 items-end bg-stone/50 p-2 text-[12px] text-moss max-sm:justify-center">
                    <span className="max-sm:sr-only">Booked</span>
                  </span>
                ) : (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={picked}
                    aria-label={`${day}, ${suffix(time)}`}
                    onClick={() => setSlot(id)}
                    className={`relative flex min-h-14 flex-1 items-end p-2 text-left text-[13px] font-medium transition-colors duration-300 max-sm:justify-center max-sm:px-0 sm:text-[14px] ${picked ? "bg-forest text-ivory" : "border border-forest/35 hover:bg-sage/50"}`}
                  >
                    {picked && <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-terra" />}
                    {time}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </Sheet>
      <div className="flex flex-col justify-end p-6 sm:p-8 lg:p-10" aria-live="polite">
        <p className="text-[15px] text-ivory/75">Pick any open time.</p>
        <div key={slot} className={arrive(on)} style={after(500, on)}>
          <p className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1vw,2.375rem)] leading-[1.05] tracking-tight">
            {days[d]}, <br className="max-lg:hidden" />
            {suffix(times[t])}
          </p>
          <p className="mt-6 flex items-center gap-3 border-t border-ivory/25 pt-5 text-[15px]">
            <span className="grid size-7 shrink-0 place-items-center bg-terra">
              <Check className="size-4" aria-hidden />
            </span>
            <span>
              <span className="block font-semibold">Inspection scheduled</span>
              <span className="text-ivory/75">
                {lead.name}, {lead.area}
              </span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
