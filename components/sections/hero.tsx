import { CalendarCheck, Megaphone, MessagesSquare, PanelTop, Send } from "lucide-react";
import { Cta } from "../ui/cta";
import { LeadDesk } from "./lead-desk";

const offer = [
  { label: "Google and Meta ads", Icon: Megaphone },
  { label: "Lead-generating landing page", Icon: PanelTop },
  { label: "AI Sales Assistant", Icon: MessagesSquare },
  { label: "Automated follow-ups", Icon: Send },
  { label: "Booked inspections", Icon: CalendarCheck },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* A blue field runs off the right edge, and the product straddles it. */}
      <div aria-hidden className="absolute top-0 right-0 h-[88%] w-[38%] rounded-bl-[2.5rem] bg-surface max-lg:top-auto max-lg:bottom-0 max-lg:h-[46%] max-lg:w-full max-lg:rounded-none">
        <div className="size-full rounded-[inherit] bg-[linear-gradient(to_right,#d3e2f6_1px,transparent_1px),linear-gradient(to_bottom,#d3e2f6_1px,transparent_1px)] mask-[linear-gradient(to_bottom_left,#000,transparent_65%)] bg-size-[4rem_4rem] bg-position-[top_right]" />
      </div>

      <div className="shell relative grid items-center gap-x-12 gap-y-12 pt-12 pb-12 sm:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7.2fr)] lg:pt-14 lg:pb-14 xl:gap-x-16">
        <div>
          <h1 className="text-[clamp(2.375rem,1.5rem+2.7vw,3.75rem)] leading-[1.05] font-bold tracking-[-0.045em] text-balance">Stop Paying for Leads You Never <span className="text-orange-ink">Convert.</span></h1>
          <p className="lede mt-5 max-w-[30rem] text-body">Connect your roofing marketing, AI sales assistant, and automated follow-ups to turn more inquiries into booked inspections.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Cta location="hero" className="max-sm:w-full" />
            <a href="#how-it-works" className="btn btn-quiet max-sm:w-full">
              See How It Works
            </a>
          </div>
        </div>
        <LeadDesk />
      </div>

      <div className="relative border-y border-line bg-white">
        <ul aria-label="What Roof Engine AI includes" className="shell flex flex-wrap justify-between gap-x-6 gap-y-3 py-5 max-lg:justify-start max-sm:grid max-sm:grid-cols-1">
          {offer.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-2.5 text-[15px] font-medium lg:max-xl:text-[13px]">
              <Icon className="size-[1.125rem] text-action" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
