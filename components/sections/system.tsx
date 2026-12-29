import type { ReactNode } from "react";
import { Cta } from "../ui/cta";
import { Reveal } from "../ui/motion";
import { Bubble, Initials, KeepTogether, lead, Mock, Status } from "../ui/product";

const pipeline = [
  [lead.name, lead.job, "Inspection set"],
  ["Marcus Hale", "Leak repair", "In conversation"],
  ["Priya Nair", "Storm damage", "Follow-up sent"],
  ["Tom Okafor", "Flashing repair", "New inquiry"],
];

/**
 * One product screen, annotated. On extra-wide screens the four callouts sit in the margins with leader
 * lines into the regions they describe. Below that, each callout sits beside or above its own region.
 */
export function System() {
  return (
    <section aria-labelledby="system-title" className="section-y">
      <div className="shell">
        <Reveal className="max-w-3xl">
          <h2 id="system-title" className="h2 text-[clamp(1.875rem,1.1rem+2.5vw,3.25rem)]!">
            Meet the System That Keeps Your Roofing Leads Moving.
          </h2>
          <div className="lede mt-6 max-w-2xl space-y-3 text-slate">
            <p>Roof Engine AI brings your marketing, lead management, AI-powered conversations, and automated follow-ups together in one connected growth system.</p>
            <p>Instead of letting inquiries sit unanswered, Roof Engine helps engage homeowners and move them towards scheduling an inspection.</p>
          </div>
        </Reveal>

        <div className="plate relative mt-14 grid gap-x-8 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:mt-20 xl:grid-cols-[14.5rem_minmax(0,1fr)_minmax(0,1fr)_14.5rem] xl:grid-rows-[auto_auto_auto] xl:gap-x-0">
          {/* The window frame behind all four regions */}
          <div aria-hidden className="rounded-panel border border-line bg-white shadow-lift max-md:hidden md:col-start-2 md:row-start-1 md:row-end-6 xl:col-end-4 xl:row-end-4" />
          <div aria-hidden className="relative flex h-14 items-center gap-3 border-b border-line px-5 max-md:hidden md:col-start-2 md:row-start-1 xl:col-end-4">
            <Initials strong>{lead.initials}</Initials>
            <p className="text-[14px] font-semibold">{lead.name}</p>
            <p className="text-[13px] text-slate max-lg:hidden">
              {lead.job}, {lead.area}
            </p>
            <span className="ml-auto">
              <Status tone="done">Inspection set</Status>
            </span>
          </div>

          <Callout n={1} title="Respond to Leads 24/7" className="md:row-start-2 xl:col-start-1" text="Your AI Sales Assistant engages homeowners, answers initial questions, and captures important roofing project details." />
          <Region n={1} label="Conversation in which the AI Sales Assistant answers a late-evening question and records the roof details." className="md:row-start-2 xl:col-start-2 xl:border-r">
            <Head title="Conversation" meta="Sunday, 9:47 PM" />
            <div className="flex flex-col gap-2">
              <Bubble from="homeowner">Do you handle storm damage? A few shingles came off tonight.</Bubble>
              <Bubble from="ai">Yes, we can help with that. Is any water getting inside, and roughly how old is the roof?</Bubble>
              <Bubble from="homeowner">No leaks. About 20 years.</Bubble>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-3 text-[12px]">
              {[
                ["Issue", "Storm damage"],
                ["Leaks", "None"],
                ["Roof age", "20 years"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-slate">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </Region>

          <Callout n={2} title="Never Miss a Follow-Up" className="md:row-start-3 xl:col-start-1" text="Automated follow-ups help keep your business connected with homeowners who have shown interest." />
          <Region n={2} label="Follow-up history: a text the same day, a check-in on day two, and a homeowner reply." className="md:row-start-3 xl:col-start-2 xl:border-r">
            <Head title="Follow-up" meta="Automatic" />
            <ol className="text-[13px]">
              {[
                ["Sun", "Text message", "Delivered"],
                ["Mon", "Inspection times", "Delivered"],
                ["Mon", "Homeowner reply", "Tuesday works"],
              ].map(([d, t, s], i) => (
                <li key={t} className="grid grid-cols-[2.25rem_1rem_1fr_auto] items-stretch gap-x-2">
                  <span className="py-2 text-slate">{d}</span>
                  <span className="relative">
                    <span className={`absolute left-[7px] w-0.5 bg-ember ${i === 0 ? "top-1/2 bottom-0" : i === 2 ? "top-0 bottom-1/2" : "inset-y-0"}`} />
                    <span className={`absolute top-1/2 left-[3px] size-2.5 -translate-y-1/2 rounded-full border-2 border-ember ${i === 2 ? "bg-ember" : "bg-white"}`} />
                  </span>
                  <span className={`py-2 ${i === 2 ? "font-semibold" : ""}`}>{t}</span>
                  <span className="py-2 text-slate">{s}</span>
                </li>
              ))}
            </ol>
          </Region>

          <Callout n={3} title="Turn Interest Into Inspections" right className="md:row-start-4 xl:col-start-4 xl:row-start-2" text="Calendar integration helps interested homeowners move towards scheduling an inspection." />
          <Region n={3} label="Calendar for Tuesday with a roof inspection booked at 10 AM." className="md:row-start-4 xl:col-start-3 xl:row-start-2">
            <Head title="Calendar" meta="Tuesday" />
            <div className="grid grid-cols-[3rem_1fr] text-[12px] text-slate">
              {["8 AM", "9 AM", "10 AM", "11 AM", "12 PM"].map((t) => (
                <div key={t} className="contents">
                  <span className="h-12 tabular-nums">{t}</span>
                  <div className="border-t border-line">
                    {t === "10 AM" && (
                      <div className="flex h-12 flex-col justify-center bg-ember px-3 leading-tight text-navy">
                        <span className="font-semibold">Roof inspection</span>
                        <span>{lead.name}</span>
                      </div>
                    )}
                    {t === "8 AM" && <div className="flex h-9 items-center bg-mist px-3 text-slate">Crew meeting</div>}
                  </div>
                </div>
              ))}
            </div>
          </Region>

          <Callout n={4} title="Keep Everything Organized" right className="md:row-start-5 xl:col-start-4 xl:row-start-3" text="Manage inquiries, conversations, customer information, and opportunities through your connected CRM." />
          <Region n={4} label="CRM list of four homeowners with project type and current status." className="md:row-start-5 md:border-b-0 xl:col-start-3 xl:row-start-3">
            <Head title="All leads" meta="CRM" />
            <ul className="text-[13px]">
              {pipeline.map(([name, job, status], i) => (
                <li key={name} className="flex items-center justify-between gap-3 border-t border-line py-2">
                  <span className="min-w-0 truncate">
                    <span className="font-semibold">{name}</span> <span className="text-slate xl:max-[88rem]:hidden">{job}</span>
                  </span>
                  <Status tone={i === 0 ? "done" : status === "New inquiry" ? "new" : "idle"}>{status}</Status>
                </li>
              ))}
            </ul>
          </Region>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 xl:px-[14.5rem]">
          <p className="text-[12px] text-slate">Illustrative interface with sample data.</p>
          <Cta location="system" variant="text-cta" />
        </div>
      </div>
    </section>
  );
}

function Callout({ n, title, text, right, className }: { n: number; title: string; text: string; right?: boolean; className: string }) {
  return (
    <div className={`call call-${n} relative max-md:pt-10 max-md:pb-5 md:col-start-1 md:py-6 ${right ? "xl:pl-8" : "xl:pr-8"} ${className}`}>
      {/* Leader line into the region */}
      <span aria-hidden className={`leader absolute top-[2.375rem] hidden h-0.5 bg-ember xl:block ${right ? "-left-5 w-11" : "-right-5 w-8"}`}>
        <span className={`absolute -top-1 size-2.5 rounded-full bg-ember ring-4 ring-white ${right ? "-left-1" : "-right-1"}`} />
      </span>
      <Reveal>
        <h3 className="h3">
          <span className="mb-1 block text-[15px] text-slate">0{n}.</span>
          <KeepTogether>{title}</KeepTogether>
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-pretty text-slate">{text}</p>
      </Reveal>
    </div>
  );
}

function Region({ n, label, className, children }: { n: number; label: string; className: string; children: ReactNode }) {
  return (
    <Mock label={label} className={`region region-${n} relative block border-line p-5 max-md:rounded-panel max-md:border max-md:shadow-panel md:col-start-2 md:border-b xl:px-7 xl:py-6 ${className}`}>
      {children}
    </Mock>
  );
}

function Head({ title, meta }: { title: string; meta: string }) {
  return (
    <p className="mb-3 flex items-baseline justify-between text-[13px]">
      <span className="font-semibold">{title}</span>
      <span className="text-[12px] text-slate">{meta}</span>
    </p>
  );
}
