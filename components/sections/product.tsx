import type { ReactNode } from "react";
import { Reveal } from "../ui/motion";
import { KeepTogether } from "../ui/product";
import { DayPlan, FollowUpPlan, Intake, Ledger } from "./product-previews";

/** Four working previews. Each has its own ground and its own kind of interface. */
export function Product() {
  return (
    <section id="why-roof-engine" aria-labelledby="product-title" className="section-y">
      <div className="shell">
        <Reveal>
          <h2 id="product-title" className="h2 max-w-[17em]">
            Everything Your Roofing Growth Needs. <span className="text-action">Connected.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-12 lg:gap-5">
          <Reveal className="on-dark flex flex-col rounded-2xl bg-navy p-5 sm:p-8 lg:col-span-7">
            <Head title="AI Sales Assistant" className="text-white/80">
              Replies to homeowners right away, answers their first questions, and collects the project details your team needs before calling.
            </Head>
            <Intake />
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col rounded-2xl bg-surface p-5 sm:p-8 lg:col-span-5">
            <Head title="Automated Follow-Ups">Texts and emails go out on schedule to keep homeowners engaged, then stop as soon as someone replies.</Head>
            <FollowUpPlan />
          </Reveal>
          <Reveal className="flex flex-col rounded-2xl border border-line p-5 sm:p-8 lg:col-span-5">
            <Head title="Inspection Scheduling">Homeowners choose from your open times, and the inspection goes straight onto your calendar. No phone tag.</Head>
            <DayPlan />
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col overflow-hidden rounded-2xl bg-mist pt-5 pl-5 sm:pt-8 sm:pl-8 lg:col-span-7">
            <Head title="Connected Lead Management" className="pr-5 text-body sm:pr-8">
              Every inquiry, conversation, and appointment lives in one place, so your office always knows who needs attention next.
            </Head>
            <Ledger />
          </Reveal>
        </div>
        <p className="mt-4 text-[13px] text-body">Previews show sample data.</p>
      </div>
    </section>
  );
}

function Head({ title, className = "text-body", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <>
      <h3 className="h3">
        <KeepTogether>{title}</KeepTogether>
      </h3>
      <p className={`mt-2 max-w-[31rem] text-[16px] leading-normal text-pretty ${className}`}>{children}</p>
    </>
  );
}
