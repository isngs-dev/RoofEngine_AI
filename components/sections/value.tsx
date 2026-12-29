import { Cta } from "../ui/cta";
import { Reveal } from "../ui/motion";
import { KeepTogether } from "../ui/product";

const traditional = ["Ad", "Inquiry", "Manual Response", "Uncertain Follow-Up"];
const engine = ["Ad", "Inquiry", "AI Engagement", "Automated Follow-Up", "Inspection Scheduling"];

const benefits = [
  "Less time chasing unanswered inquiries.",
  "More consistent communication with homeowners.",
  "More opportunities to turn inquiries into roofing jobs.",
];

/* Traditional marketing thins out after the inquiry: solid, solid, outlined, dotted, nothing. */
const thinning = ["bg-[#d5dae2]", "bg-[#d5dae2]", "border-2 border-dashed border-slate/60", "border-2 border-dotted border-slate/50"];

/**
 * A reach chart: how far each approach carries a lead. Two bars share one five-stage scale.
 * They run across the page on wide screens and stand side by side on phones.
 */
export function Value() {
  return (
    <section aria-labelledby="value-title" className="section-y overflow-hidden">
      <div className="shell">
        <h2 id="value-title" className="h2 max-w-3xl text-[clamp(2rem,1.1rem+3.2vw,3.75rem)]! leading-[1.03]!">
          Don&apos;t Pay for Marketing That Stops at the Lead.
        </h2>

        <div className="mt-12 grid grid-cols-2 gap-x-3 lg:mt-16 lg:grid-cols-1 lg:gap-y-10">
          <div>
            <h3 className="font-display text-lg font-bold text-slate max-lg:min-h-14">Traditional Marketing</h3>
            <ol className="mt-3 grid auto-rows-[5.5rem] gap-1 lg:auto-rows-[6.5rem] lg:grid-cols-5">
              {traditional.map((label, i) => (
                <li key={label} className={`flex items-end p-3 text-[15px] leading-tight font-semibold text-[#4d5b70] lg:p-4 lg:text-lg ${thinning[i]}`}>
                  <span>
                    <KeepTogether>{label}</KeepTogether>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold max-lg:min-h-14">Roof Engine AI</h3>
            {/* Bleeds off the right edge of the page on wide screens */}
            <div className="relative mt-3">
              <Reveal y={0} x={-40} className="absolute inset-y-0 left-0 w-full bg-navy lg:w-[calc(100%+max(2.5rem,(100vw-75rem)/2))]">
                <span className="absolute inset-x-0 bottom-0 h-[5.5rem] bg-ember lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[calc(20%+max(2.5rem,(100vw-75rem)/2)*0.8)]" />
              </Reveal>
              <ol className="relative grid auto-rows-[5.5rem] gap-1 text-white lg:auto-rows-[6.5rem] lg:grid-cols-5">
                {engine.map((label, i) => (
                  <li key={label} className={`p-3 lg:p-4 ${i === engine.length - 1 ? "text-navy" : ""}`}>
                    <Reveal y={0} x={-12} delay={0.15 + i * 0.12} className="flex h-full items-end text-[15px] leading-tight font-semibold lg:text-lg">
                      <span>
                        <KeepTogether>{label}</KeepTogether>
                      </span>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="lede max-w-xl space-y-4 text-slate">
            <p>Traditional marketing often focuses on getting people to click, call, or fill out a form.</p>
            <p className="font-semibold text-navy">But generating an inquiry is only the beginning.</p>
            <p>Roof Engine AI goes further by connecting lead generation with AI-powered engagement, automated follow-ups, and inspection scheduling.</p>
            <p>You get more than advertising. You get a system designed to help your roofing business make the most of every opportunity.</p>
          </div>
          <div>
            <ul>
              {benefits.map((b, i) => (
                <li key={b} className="border-b border-line first:border-t">
                  <Reveal delay={i * 0.08} className="py-5 font-display text-[clamp(1.25rem,1rem+0.9vw,1.625rem)] leading-tight font-bold tracking-[-0.025em] text-pretty lg:py-6">
                    {b}
                  </Reveal>
                </li>
              ))}
            </ul>
            <Cta location="value" className="mt-9 max-sm:w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
