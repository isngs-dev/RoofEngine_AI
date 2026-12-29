import dynamic from "next/dynamic";

// Server-rendered, with the form and validation libraries in their own chunk.
const LeadForm = dynamic(() => import("./lead-form").then((mod) => mod.LeadForm));

export function GrowthPlan() {
  return (
    <section id="growth-plan" aria-labelledby="plan-title" className="on-light bg-stone py-[clamp(4rem,8vw,7rem)]">
      <LeadForm>
        <h2 id="plan-title" className="h2 text-[clamp(2rem,1.3rem+2vw,3rem)]">
          Let&apos;s Build a Better Growth System for Your Roofing Business.
        </h2>
        <p className="lede mt-6 max-w-lg">Tell us about your roofing business, your current marketing process, and the challenges you&apos;re facing. We&apos;ll help identify opportunities to improve your lead-to-inspection journey.</p>
      </LeadForm>
    </section>
  );
}
