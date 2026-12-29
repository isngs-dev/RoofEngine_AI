"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { ease } from "../ui/motion";

const faqs = [
  {
    q: "What exactly is Roof Engine AI?",
    a: "Roof Engine AI is an all-in-one marketing and lead management system built exclusively for roofing contractors. It combines advertising, a dedicated landing page, an AI Sales Assistant, automated follow-ups, appointment scheduling, and CRM.",
  },
  {
    q: "Does Roof Engine AI generate leads or just manage them?",
    a: "Roof Engine supports both. It combines Google and Meta advertising with tools that help capture, engage, and follow up with incoming inquiries.",
  },
  {
    q: "How does the AI Sales Assistant work?",
    a: "The AI Sales Assistant engages homeowners, responds to initial questions, and collects important details about their roofing projects, helping move conversations towards the next step.",
  },
  {
    q: "Will it follow up with homeowners automatically?",
    a: "Yes. Roof Engine includes automated follow-ups to help keep potential customers engaged instead of relying entirely on manual calls and messages.",
  },
  {
    q: "Is Roof Engine designed specifically for roofing businesses?",
    a: "Yes. The entire system is built around the needs of roofing contractors and their homeowner lead-to-inspection process.",
  },
  {
    q: "Do I need to manage multiple marketing tools?",
    a: "Roof Engine brings the key elements of your marketing and lead management process together in one connected system.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-title" className="pt-40 pb-[clamp(4.5rem,9vw,8rem)] lg:pt-52">
      <div id="faqs" className="shell scroll-mt-10">
        <h2 id="faq-title" className="h2">
          Frequently Asked Questions
        </h2>
        <div className="mt-10 border-t-2 border-navy lg:mt-14">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              /* Question on the left, answer on the right; the answer drops below on small screens. */
              <div key={q} className="grid border-b border-line lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
                <h3>
                  <button
                    type="button"
                    id={`faq-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a${i}`}
                    onClick={() => {
                      setOpen(isOpen ? null : i);
                      track("faq_toggle", { question: q, action: isOpen ? "close" : "open" });
                    }}
                    className="group flex w-full items-start gap-4 py-5 text-left font-display text-lg leading-snug font-bold tracking-tight lg:py-7 lg:text-xl"
                  >
                    <ChevronDown aria-hidden strokeWidth={2.5} className={`mt-0.5 size-5 shrink-0 transition-[rotate,color] duration-300 lg:mt-1 ${isOpen ? "rotate-0 text-ember" : "-rotate-90 text-slate group-hover:text-navy"}`} />
                    {q}
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`faq-a${i}`}
                      role="region"
                      aria-labelledby={`faq-q${i}`}
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <p className="lede pb-7 text-slate max-lg:pl-9 lg:py-7">{a}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
