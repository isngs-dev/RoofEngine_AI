import { Cta } from "../ui/cta";
import { LeadDesk } from "./lead-desk";

/** The product takes the right-hand bay of the page, flush to the edge, rather than floating on it as a picture. */
export function Hero() {
  return (
    <section className="on-light gutter-l grid border-b border-forest/20 max-lg:pr-0 lg:min-h-[min(calc(100svh-4.5rem),47rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7.4fr)]">
      <div className="flex flex-col justify-center py-12 max-lg:pr-5 sm:py-16 lg:py-14 lg:pr-12 xl:pr-16">
        <p className="meta uppercase tracking-[0.02em]! text-terra-ink">Roofing Business Growth System</p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,1.45rem+3vw,4rem)] leading-[1.01] font-medium tracking-[-0.045em] text-balance">Stop Paying for Leads You Never Convert.</h1>
        <p className="lede mt-6 max-w-[33rem] text-moss">
          You&apos;re spending money to get roofing inquiries. Roof Engine AI connects your marketing, instant AI engagement, and automated follow-ups to help turn more of those inquiries into booked inspections.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Cta location="hero" className="max-sm:w-full" />
          <a href="#how-it-works" className="link">
            Explore How It Works
          </a>
        </div>
        <p className="mt-8 flex items-center gap-3 text-[15px] text-moss">
          <span aria-hidden className="h-px w-8 bg-terra" />
          Marketing that works beyond the first click.
        </p>
      </div>
      <LeadDesk />
    </section>
  );
}
