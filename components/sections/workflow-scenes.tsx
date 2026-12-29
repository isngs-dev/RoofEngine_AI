import { CalendarCheck, Check } from "lucide-react";
import { Bubble, lead, Mock, Panel, PanelHead, Status } from "../ui/product";

/* One interface scene per workflow step. `on` is set once the visitor reaches the step. */
type SceneProps = { on: boolean };

const stage = "pin:h-[clamp(20rem,48vh,25rem)]";
const show = (on: boolean) => `transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`;
const later = (ms: number, on: boolean) => ({ transitionDelay: on ? `${ms}ms` : "0ms" });

export function AdScene({ on }: SceneProps) {
  return (
    <Mock label="Sample search ad and social ad for a roofing company." className={`relative block ${stage}`}>
      <Panel className="relative p-5 sm:w-[62%] pin:absolute pin:top-0 pin:left-0">
        <p className="text-[12px] text-slate">
          <span className="font-semibold text-navy">Sponsored</span> on Google
        </p>
        <p className="mt-2 font-display text-lg leading-snug font-bold">Roof Replacement in Franklin, TN</p>
        <p className="mt-1 text-[13px] leading-relaxed text-slate">Storm damage or an aging roof? Tell us about your project and request an inspection.</p>
        <p className="mt-3 text-[13px] font-semibold underline decoration-ember decoration-2 underline-offset-4">Request an inspection</p>
      </Panel>
      <Panel className={`relative z-10 mt-3 overflow-hidden sm:-mt-6 sm:ml-auto sm:w-[56%] pin:absolute pin:right-0 pin:bottom-0 pin:mt-0 ${show(on)}`}>
        <p className="px-4 py-3 text-[12px] text-slate">
          <span className="font-semibold text-navy">Your Roofing Company</span> · Sponsored on Meta
        </p>
        {/* Ad creative: a shingle field cut at a 6/12 pitch */}
        <svg viewBox="0 0 400 130" className="block w-full bg-mist">
          <defs>
            <pattern id="shingle" width="40" height="28" patternUnits="userSpaceOnUse">
              <rect width="40" height="28" fill="#101D32" />
              <path d="M0 14H40M0 28H40M10 0V14M30 14V28" stroke="#fff" strokeOpacity="0.22" />
            </pattern>
          </defs>
          <path d="M0 130 L200 30 L400 130 Z" fill="url(#shingle)" />
          <path d="M-10 135 L200 30 L410 135" fill="none" stroke="#E87532" strokeWidth="5" />
        </svg>
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <span className="text-[13px] font-semibold">Is your roof ready for the next storm?</span>
          <Status tone="active">Learn more</Status>
        </div>
      </Panel>
    </Mock>
  );
}

export function LandingScene({ on }: SceneProps) {
  return (
    <Mock label="Sample roofing landing page with an inquiry form filled in by a homeowner." className="block">
      <Panel className={`overflow-hidden ${stage}`}>
        <div className="flex h-10 items-center border-b border-line px-4">
          <span className="min-w-0 truncate rounded bg-mist px-3 py-1 text-[12px] text-slate ring-1 ring-line ring-inset">yourroofingcompany.com/inspection</span>
        </div>
        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:gap-10 sm:p-8 pin:h-[calc(100%-2.5rem)] pin:items-center">
          <div className="max-sm:hidden">
            <p className="font-display text-2xl leading-tight font-bold tracking-tight">Request your roof inspection</p>
            <p className="mt-3 text-[13px] leading-relaxed text-slate">Tell us what&apos;s going on with your roof and we&apos;ll be in touch.</p>
            <svg viewBox="0 0 240 70" className="mt-6 w-full" fill="none" strokeWidth="3">
              <path d="M0 65 L120 5 L240 65" stroke="#E87532" />
              <path d="M36 65 L120 23 L204 65" stroke="#E5E7EB" />
            </svg>
          </div>
          <div className="space-y-3">
            {[
              ["Name", lead.name],
              ["Project", lead.job],
              ["Location", lead.area],
            ].map(([k, v], i) => (
              <div key={k} className="rounded-ctl border border-line px-3 py-1.5">
                <p className="text-[11px] text-slate">{k}</p>
                <p className={`text-[13px] font-semibold ${show(on)}`} style={later(150 + i * 200, on)}>
                  {v}
                </p>
              </div>
            ))}
            <p className={`flex h-10 items-center justify-center gap-2 rounded-ctl bg-navy text-[13px] font-semibold text-white ${show(on)}`} style={later(850, on)}>
              <Check className="size-4 text-ember" strokeWidth={3} /> Inquiry captured
            </p>
          </div>
        </div>
      </Panel>
    </Mock>
  );
}

export function ChatScene({ on }: SceneProps) {
  return (
    <Mock label="AI Sales Assistant conversation with project details being filled in beside it." className="block">
      <Panel className={`grid overflow-hidden sm:grid-cols-[3fr_2fr] ${stage}`}>
        <div className="flex flex-col">
          <PanelHead title={lead.name}>
            <Status tone="active">AI engaging</Status>
          </PanelHead>
          <div className="flex flex-1 flex-col justify-center gap-2.5 p-4">
            <Bubble from="ai">Thanks for reaching out, Dana. What kind of roof do you have?</Bubble>
            <div className={`flex flex-col ${show(on)}`} style={later(500, on)}>
              <Bubble from="homeowner">Asphalt shingles, two-story house. About 20 years old.</Bubble>
            </div>
            <div className={`flex flex-col ${show(on)}`} style={later(1100, on)}>
              <Bubble from="ai">Good to know. How soon are you hoping to get it looked at?</Bubble>
            </div>
          </div>
        </div>
        <div className="border-line bg-mist max-sm:border-t sm:border-l">
          <p className="flex min-h-11 items-center border-b border-line px-4 text-[13px] font-semibold">Project details</p>
          <dl className="space-y-3 p-4 text-[12px] max-sm:grid max-sm:grid-cols-2 max-sm:gap-3 max-sm:space-y-0">
            {[
              ["Roof type", "Asphalt shingle"],
              ["Stories", "Two"],
              ["Roof age", "About 20 years"],
              ["Timeline", "Asking now"],
            ].map(([k, v], i) => (
              <div key={k}>
                <dt className="text-slate">{k}</dt>
                <dd className={`text-[13px] font-semibold ${show(on)}`} style={later(700 + i * 180, on)}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Panel>
    </Mock>
  );
}

const cadence = [
  { day: "Day 0", kind: "Text", copy: "Thanks for your inquiry, Dana." },
  { day: "Day 1", kind: "Text", copy: "Any questions about your roof?" },
  { day: "Day 3", kind: "Email", copy: "Here are open inspection times." },
  { day: "Day 3", kind: "Reply", copy: "Tuesday morning works." },
];

export function FollowUpScene({ on }: SceneProps) {
  return (
    <Mock label="Automatic follow-up sequence over three days, ending with a homeowner reply." className="block">
      <Panel className={`flex flex-col overflow-hidden ${stage}`}>
        <PanelHead title="Follow-up sequence">
          <Status tone="active">Automatic</Status>
        </PanelHead>
        <ol className="grid flex-1 max-sm:divide-y max-sm:divide-line sm:grid-cols-4 sm:divide-x sm:divide-line">
          {cadence.map((c, i) => {
            const reply = c.kind === "Reply";
            return (
              <li key={i} className={`flex gap-3 p-4 sm:flex-col ${reply ? "bg-mist" : ""}`}>
                <div className="w-14 shrink-0 text-[12px] sm:w-auto">
                  <p className="font-semibold">{c.day}</p>
                  <p className="text-slate">{c.kind}</p>
                </div>
                {/* Spacers make the messages climb towards the reply. */}
                <span className="max-sm:hidden" style={{ flex: cadence.length - 1 - i }} />
                <div className={show(on)} style={later(200 + i * 380, on)}>
                  <p className={`rounded-lg px-3 py-2 text-[13px] leading-snug ${reply ? "bg-ember font-semibold" : "bg-navy text-white"}`}>{c.copy}</p>
                </div>
                <span className="max-sm:hidden" style={{ flex: i }} />
              </li>
            );
          })}
        </ol>
      </Panel>
    </Mock>
  );
}

export function CalendarScene({ on }: SceneProps) {
  return (
    <Mock label="Weekly calendar where a roof inspection is placed on Tuesday at 10 AM." className={`relative block ${stage}`}>
      <Panel className="flex h-full flex-col overflow-hidden">
        <div className="grid grid-cols-[2.75rem_repeat(5,1fr)] border-b border-line text-center text-[12px] font-semibold">
          <span />
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
            <span key={d} className={`py-3 ${d === "Tue" ? "text-navy" : "text-slate"}`}>
              {d}
            </span>
          ))}
        </div>
        {["9 AM", "10 AM", "11 AM", "12 PM", "1 PM"].map((t) => (
          <div key={t} className="grid h-14 grid-cols-[2.75rem_repeat(5,1fr)] border-b border-line last:border-0 pin:h-auto pin:flex-1">
            <span className="pt-1.5 pl-2 text-[11px] text-slate tabular-nums">{t}</span>
            {[0, 1, 2, 3, 4].map((d) => (
              <span key={d} className="relative border-l border-line">
                {t === "10 AM" && d === 1 && (
                  <span
                    className={`absolute inset-0.5 flex flex-col justify-center overflow-hidden rounded bg-ember px-2 text-[11px] leading-tight font-semibold transition-[opacity,translate] duration-700 ease-out ${on ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"}`}
                    style={later(400, on)}
                  >
                    <Check className="mx-auto size-4 sm:hidden" strokeWidth={3} />
                    <span className="truncate max-sm:hidden">Inspection</span>
                    <span className="truncate font-medium max-sm:hidden">{lead.name}</span>
                  </span>
                )}
                {((t === "9 AM" && d === 3) || (t === "12 PM" && d === 0)) && <span className="absolute inset-0.5 rounded bg-mist ring-1 ring-line ring-inset" />}
              </span>
            ))}
          </div>
        ))}
      </Panel>
      <Panel className={`relative mt-3 flex items-center gap-3 p-4 shadow-lift! sm:absolute sm:right-5 sm:bottom-5 sm:mt-0 ${show(on)}`}>
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-navy text-white">
          <CalendarCheck className="size-5" />
        </span>
        <p className="text-[13px] leading-snug">
          <span className="block font-semibold">Inspection scheduled</span>
          <span className="text-slate">
            {lead.name}, {lead.slot}
          </span>
        </p>
      </Panel>
    </Mock>
  );
}
