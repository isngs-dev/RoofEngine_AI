import { Cta } from "../ui/cta";
import { HeroDemo } from "./hero-demo";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-10 pb-12 lg:pt-12 lg:pb-16">
      <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 xl:gap-20">
        <div className="animate-rise lg:-mt-24">
          <h1 className="font-display text-[clamp(2.375rem,1.3rem+3.7vw,4.125rem)] leading-[1] font-extrabold tracking-[-0.045em] text-balance">Stop Paying for Leads You Never Convert.</h1>
          <p className="mt-7 max-w-md font-display text-lg leading-snug font-semibold tracking-tight text-pretty">
            You&apos;re spending money to get roofing inquiries. But how many actually turn into booked inspections?
          </p>
          <p className="lede mt-4 max-w-md text-slate">
            Roof Engine AI helps your roofing business respond faster, follow up automatically, and turn more homeowner inquiries into real sales opportunities.
          </p>
          <Cta location="hero" className="mt-8 max-sm:w-full" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate">See how you can stop losing opportunities and get more value from every lead.</p>
        </div>
        <HeroDemo />
      </div>
    </section>
  );
}
