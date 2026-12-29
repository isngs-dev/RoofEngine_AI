import type { ReactNode } from "react";

/* Sample homeowners and the building blocks for the product interfaces. */

type Message = { from: "homeowner" | "ai"; time: string; text: string };
export type SampleLead = {
  name: string;
  job: string;
  area: string;
  source: string;
  thread: [Message, Message, Message, Message, Message];
  details: [string, string][];
  slot: string;
  /** Where this lead stands when it is first opened. */
  at: number;
};

/** The thread and the pipeline share an index: message 0 is the inquiry, message 4 the booking. */
export const pipeline = ["Inquiry", "AI reply", "Details", "Follow-up", "Inspection"];

export const leads: SampleLead[] = [
  {
    name: "Dana Whitfield",
    job: "Storm damage",
    area: "Franklin, TN",
    source: "Google Ads",
    thread: [
      { from: "homeowner", time: "6:12 PM", text: "We lost some shingles in the last storm. Can someone take a look?" },
      { from: "ai", time: "6:12 PM", text: "Hi Dana, thanks for reaching out. Is any water getting inside, and roughly how old is the roof?" },
      { from: "homeowner", time: "6:14 PM", text: "No leaks that I can see. It's about 20 years old." },
      { from: "ai", time: "Mon 8:30 AM", text: "Good morning, Dana. Would Tuesday or Thursday work for an inspection?" },
      { from: "homeowner", time: "Mon 8:41 AM", text: "Tuesday morning works." },
    ],
    details: [["Issue", "Missing shingles"], ["Leaks", "None seen"], ["Roof age", "About 20 years"]],
    slot: "Tue 10:00 AM",
    at: 0,
  },
  {
    name: "Marcus Hale",
    job: "Leak repair",
    area: "Brentwood, TN",
    source: "Meta Ads",
    thread: [
      { from: "homeowner", time: "3:40 PM", text: "There's a stain on the ceiling under our chimney." },
      { from: "ai", time: "3:40 PM", text: "Thanks, Marcus. Is it still spreading, and is the attic easy to get into?" },
      { from: "homeowner", time: "3:52 PM", text: "It grows when it rains. Attic hatch is in the hall." },
      { from: "ai", time: "Mon 9:00 AM", text: "Hi Marcus, we can come look at the chimney this week. Is Wednesday any good?" },
      { from: "homeowner", time: "Mon 9:26 AM", text: "Wednesday after lunch, please." },
    ],
    details: [["Issue", "Leak at chimney"], ["Leaks", "When it rains"], ["Access", "Attic hatch, hall"]],
    slot: "Wed 1:30 PM",
    at: 2,
  },
  {
    name: "Priya Nair",
    job: "Roof replacement",
    area: "Nolensville, TN",
    source: "Landing page",
    thread: [
      { from: "homeowner", time: "11:05 AM", text: "Looking for a quote to replace our whole roof before winter." },
      { from: "ai", time: "11:05 AM", text: "Happy to help, Priya. What is the roof made of, and how many stories is the house?" },
      { from: "homeowner", time: "11:20 AM", text: "Asphalt shingle, two stories." },
      { from: "ai", time: "Thu 8:30 AM", text: "Hi Priya, an inspection is the next step for a quote. Does Friday suit you?" },
      { from: "homeowner", time: "Thu 8:33 AM", text: "Friday at 9 is perfect." },
    ],
    details: [["Material", "Asphalt shingle"], ["Stories", "Two"], ["Timing", "Before winter"]],
    slot: "Fri 9:00 AM",
    at: 4,
  },
];

/** Keeps "Follow-Up" on one line in narrow headings. */
export function KeepTogether({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
}

/** A picture made of interface parts. Assistive tech gets `label` instead of the sample data. */
export function Mock({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="img" aria-label={label} className={className}>
      <div aria-hidden className="contents">
        {children}
      </div>
    </div>
  );
}

export function Bubble({ from, time, children, className = "" }: { from: "ai" | "homeowner"; time?: string; children: ReactNode; className?: string }) {
  const ai = from === "ai";
  return (
    <div className={`flex max-w-[88%] flex-col ${ai ? "items-end self-end" : "items-start self-start"} ${className}`}>
      {time && (
        <span className="meta mb-1 text-moss">
          {ai ? "AI Sales Assistant" : "Homeowner"}, {time}
        </span>
      )}
      <p className={`px-3.5 py-2.5 text-[14px] leading-[1.45] ${ai ? "bg-forest text-ivory" : "bg-ivory text-forest ring-1 ring-stone ring-inset"}`}>{children}</p>
    </div>
  );
}

const tones = { hot: "bg-terra", sage: "bg-sage", idle: "border border-current opacity-60" };
export function Dot({ tone, live = false }: { tone: keyof typeof tones; live?: boolean }) {
  return <span aria-hidden className={`inline-block size-2 shrink-0 ${tones[tone]} ${live ? "animate-dot" : ""}`} />;
}
