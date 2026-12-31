import dynamic from "next/dynamic";

// Server-rendered, with the form and validation libraries in their own chunk.
const LeadForm = dynamic(() => import("./lead-form").then((mod) => mod.LeadForm));

export function GrowthPlan() {
  return (
    <section id="growth-plan" aria-labelledby="plan-title" className="section-y bg-surface">
      <LeadForm>
        <h2 id="plan-title" className="h2">
          Ready to Grow Your Roofing Business?
        </h2>
        <p className="lede mt-4 max-w-md text-body">Tell us about your business. Let&apos;s build a better system for turning inquiries into inspections.</p>
      </LeadForm>
    </section>
  );
}
