import { Check, X } from "lucide-react";
import { Reveal } from "../ui/motion";

const manual = [
  { title: "Advertising", note: "Clicks come in" },
  { title: "Inquiry", note: "Sits in an inbox" },
  { title: "Manual response", note: "When someone is free" },
  { title: "Uncertain follow-up", note: "If anyone remembers" },
  { title: "Lost opportunities", note: "Some never hear back" },
];
const connected = [
  { title: "Advertising", note: "Google and Meta campaigns" },
  { title: "Inquiry capture", note: "Dedicated landing page" },
  { title: "AI engagement", note: "First reply and project details" },
  { title: "Automated follow-up", note: "Texts and emails on schedule" },
  { title: "Inspection scheduling", note: "Straight to your calendar" },
];

/** The same five moments, side by side. The left chain has gaps; the right one is a single line. */
export function Difference() {
  return (
    <section id="why-roof-engine" aria-labelledby="why-title" className="section-y">
      <div className="shell grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center">
        <h2 id="why-title" className="h2">
          Marketing That Goes Beyond Lead Generation.
        </h2>

        <Reveal className="grid items-center sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="rounded-2xl bg-mist p-5 sm:rounded-r-none sm:py-7 sm:pr-5 sm:pl-7">
            <h3 className="text-[17px] font-semibold text-body">Manual lead handling</h3>
            <ol className="mt-3">
              {manual.map((s, i) => (
                <li key={s.title} className="relative flex h-[4.75rem] items-center gap-4">
                  {i > 0 && <span aria-hidden className="absolute top-[-0.625rem] left-[0.8125rem] h-5 border-l-2 border-dotted border-edge" />}
                  <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-dashed border-edge bg-white text-body">
                    <X className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <p className="text-[14px] leading-snug text-body">
                    <span className="block text-[16px] font-semibold text-navy">{s.title}</span>
                    {s.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="on-dark relative rounded-2xl bg-navy p-5 shadow-float max-sm:mt-4 sm:px-8 sm:py-10">
            <h3 className="text-[17px] font-semibold">Roof Engine AI</h3>
            <ol className="relative mt-3">
              <span aria-hidden className="absolute top-[2.375rem] bottom-[2.375rem] left-[0.8125rem] w-0.5 overflow-hidden bg-bright">
                <span className="absolute h-12 w-full animate-travel bg-white" />
              </span>
              {connected.map((s) => (
                <li key={s.title} className="relative flex h-[4.75rem] items-center gap-4">
                  <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-action">
                    <Check className="size-4" strokeWidth={2.5} />
                  </span>
                  <p className="text-[14px] leading-snug text-white/80">
                    <span className="block text-[16px] font-semibold text-white">{s.title}</span>
                    {s.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
