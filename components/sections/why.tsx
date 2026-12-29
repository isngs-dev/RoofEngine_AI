import { PhoneMissed } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "../ui/motion";
import { lead } from "../ui/product";

/* Left: what sits on a contractor's desk. Each problem is shown as the thing it leaves behind. */
const clutter: { text: string; look: string; from: number; artifact: ReactNode }[] = [
  {
    text: "Missed inquiries.",
    look: "-rotate-3 w-[74%] rounded-xl bg-white shadow-panel",
    from: -20,
    artifact: (
      <p className="flex items-center gap-2.5 text-[13px] text-slate">
        <PhoneMissed className="size-4 text-navy" /> Missed call (3) <span className="ml-auto">6:12 PM</span>
      </p>
    ),
  },
  {
    text: "Delayed responses.",
    look: "rotate-2 ml-auto w-[72%] rounded-2xl rounded-bl-none bg-[#dfe3ea]",
    from: 20,
    artifact: <p className="text-[13px] text-[#4d5b70]">&ldquo;Hi, is anyone there?&rdquo; Sent 2 days ago</p>,
  },
  {
    text: "Inconsistent follow-ups.",
    look: "-rotate-1 ml-[3%] w-[80%] bg-white border border-line",
    from: -20,
    artifact: (
      <div className="grid grid-cols-10 gap-1">
        {[1, 0, 0, 1, 0, 0, 0, 0, 1, 0].map((on, i) => (
          <span key={i} className={`h-4 ${on ? "bg-navy" : "bg-mist ring-1 ring-line ring-inset"}`} />
        ))}
      </div>
    ),
  },
  {
    text: "Scattered lead information.",
    look: "rotate-2 ml-auto w-[84%] bg-white shadow-panel",
    from: 20,
    artifact: (
      <div className="grid grid-cols-3 border border-line text-[12px] text-slate">
        {["D. Whitfeild", "615-???", "see email", "Dana W", "", "ask Mike"].map((c, i) => (
          <span key={i} className="min-h-7 border border-line px-2 py-1">
            {c}
          </span>
        ))}
      </div>
    ),
  },
  {
    text: "Manual inspection coordination.",
    look: "-rotate-2 w-[78%] bg-[#fbe9dd]",
    from: -20,
    artifact: (
      <p className="text-[14px] text-navy">
        <s>Tue 9?</s> <s>Wed</s> Thu? Call back first
      </p>
    ),
  },
];

/* Right: the same five jobs, as fields of one record. */
const connected = [
  { text: "24/7 AI engagement.", value: "Sunday, 9:47 PM" },
  { text: "Faster lead engagement.", value: "First reply sent" },
  { text: "Automated follow-ups.", value: "2 of 2 delivered" },
  { text: "Connected CRM.", value: lead.name },
  { text: "Calendar integration.", value: lead.slot },
];

/** A full-width split. The navy half runs straight into the form section below it. */
export function Why() {
  return (
    <section id="why-roof-engine" aria-labelledby="why-title" className="relative lg:grid lg:grid-cols-2">
      <div className="on-mist overflow-hidden">
        <div className="max-w-[40rem] px-5 lg:ml-auto pt-[clamp(4.5rem,8vw,7rem)] pb-16 md:px-10 lg:pb-28 lg:pr-16">
          <h2 id="why-title" className="h2">
            Your Marketing Should Work Beyond the First Click.
          </h2>
          <h3 className="mt-12 font-display text-lg font-bold text-slate lg:mt-16">Without a Connected System</h3>
          <ul className="mt-7">
            {clutter.map((c, i) => (
              <li key={c.text} className="relative -mb-2 last:mb-0" style={{ zIndex: i % 2 }}>
                <Reveal x={c.from} y={10} delay={i * 0.07}>
                  <div className={`px-4 py-3.5 ${c.look}`}>
                    <p className="font-semibold">{c.text}</p>
                    <div aria-hidden className="mt-2">
                      {c.artifact}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="on-navy flex">
        <div className="flex w-full max-w-[40rem] flex-col px-5 pt-16 pb-16 md:px-10 lg:pt-[clamp(4.5rem,8vw,7rem)] lg:pb-28 lg:pl-16">
          <h3 className="font-display text-lg font-bold">With Roof Engine AI</h3>
          <ul className="relative mt-7">
            {/* The spine: one line through every row */}
            <li aria-hidden role="presentation" className="absolute top-8 bottom-8 left-[7px] w-0.5 bg-ember" />
            {connected.map(({ text, value }, i) => (
              <li key={text} className="relative border-b border-white/15 pl-9 first:border-t">
                <span aria-hidden className="absolute top-1/2 left-0 size-4 -translate-y-1/2 rounded-full border-3 border-ember bg-navy" />
                <Reveal y={0} x={16} delay={i * 0.09} className="flex min-h-[5.25rem] flex-wrap items-center justify-between gap-x-5 py-3">
                  <span className="font-display text-[clamp(1.1875rem,1rem+0.7vw,1.5rem)] font-bold tracking-[-0.025em]">{text}</span>
                  <span aria-hidden className="text-[13px] text-white/70">
                    {value}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-12 font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] leading-snug font-semibold tracking-tight text-pretty lg:mt-auto lg:pt-14">
            Stop letting good opportunities disappear because nobody followed up. Give every inquiry a better chance to become your next roofing customer.
          </p>
        </div>
      </div>
    </section>
  );
}
