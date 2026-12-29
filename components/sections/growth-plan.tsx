import dynamic from "next/dynamic";

// Server-rendered, with the form and validation libraries in their own chunk.
const LeadForm = dynamic(() => import("./lead-form").then((mod) => mod.LeadForm));

export function GrowthPlan() {
  return (
    <section id="growth-plan" aria-labelledby="plan-title" className="on-navy pt-[clamp(4.5rem,8vw,7rem)]">
      <LeadForm>
        <h2 id="plan-title" className="h2 text-[clamp(2rem,1.1rem+2.9vw,3.5rem)]! leading-[1.05]!">
          Ready to Stop Losing Roofing Opportunities?
        </h2>
        <div className="lede mt-6 max-w-lg space-y-4 text-white/75">
          <p>Let&apos;s take a look at your roofing business, your current lead generation process, and where you could be losing potential customers.</p>
          <p>Fill out the form below to receive your Free Roofing Growth Plan and discover how Roof Engine AI can help you get more value from your marketing.</p>
        </div>
      </LeadForm>
    </section>
  );
}
