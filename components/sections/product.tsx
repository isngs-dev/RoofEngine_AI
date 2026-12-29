import { KeepTogether } from "../ui/product";
import { Reveal } from "../ui/motion";
import { DayPlan, FollowUpPlan, Intake, Ledger } from "./product-previews";

/**
 * Laid out like a floor plan: four rooms of different sizes sharing walls. A terracotta door joins each room to the next,
 * in the order a lead passes through them.
 */
export function Product() {
  return (
    <section aria-labelledby="product-title" className="on-light section-y">
      <div className="shell">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
          <h2 id="product-title" className="font-display text-[clamp(2.25rem,1.2rem+3.6vw,4.5rem)] leading-[0.98] font-light tracking-[-0.05em] text-balance">
            Your Marketing Shouldn&apos;t Stop at the Lead.
          </h2>
          <p className="lede text-moss">Roof Engine AI connects the essential parts of your roofing marketing and sales process, helping every inquiry move towards a meaningful next step.</p>
        </Reveal>

        <div className="mt-14 grid border border-forest/25 bg-paper lg:mt-20 lg:grid-cols-12">
          <Room title="AI Sales Assistant" text="Asks what an experienced estimator would ask first, day or night, and writes the answers down." className="border-b lg:col-span-7 lg:border-r" door="bottom lg:right">
            <Intake />
          </Room>
          <Room title="Automated Follow-Ups" text="Texts and emails go out on schedule, and stop when the homeowner answers." className="border-b bg-sage lg:col-span-5 [&_.sub]:text-forest" door="bottom lg:bottom">
            <FollowUpPlan />
          </Room>
          <Room title="Inspection Scheduling" text="Finds room in the day you already have." className="border-b lg:col-span-12" door="bottom lg:bottom" wide>
            <DayPlan />
          </Room>
          <Room title="Connected Lead Management" text="Every inquiry, conversation and appointment in one list your whole office can read." className="bg-ivory lg:col-span-12" wide>
            <Ledger />
          </Room>
        </div>
        <p className="mt-4 text-[13px] text-moss">Interfaces show sample data.</p>
      </div>
    </section>
  );
}

function Room({ title, text, className, door, wide, children }: { title: string; text: string; className: string; door?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={`relative border-forest/25 ${wide ? "lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]" : "flex flex-col"} ${className}`}>
      <div className={`p-6 pb-0 sm:p-9 sm:pb-0 ${wide ? "lg:pb-9" : ""}`}>
        <h3 className="h3">
          <KeepTogether>{title}</KeepTogether>
        </h3>
        <p className="sub mt-3 max-w-[26rem] text-[16px] leading-snug text-pretty text-moss">{text}</p>
      </div>
      <div className="min-w-0 flex-1 p-6 sm:p-9">{children}</div>
      {door && <span aria-hidden className={`absolute z-10 bg-terra ${door.endsWith("lg:right") ? "-bottom-1 left-9 h-[7px] w-14 lg:top-14 lg:-right-1 lg:bottom-auto lg:left-auto lg:h-14 lg:w-[7px]" : "-bottom-1 left-9 h-[7px] w-14"}`} />}
    </div>
  );
}
