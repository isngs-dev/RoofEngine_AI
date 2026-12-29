"use client";

import { AnimatePresence, m } from "framer-motion";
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
    <section aria-labelledby="faq-title" className="on-light section-y">
      <div id="faqs" className="shell grid scroll-mt-10 gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <h2 id="faq-title" className="font-display text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-[1.08] font-medium tracking-[-0.035em] lg:sticky lg:top-28 lg:self-start">
          Frequently <br className="max-lg:hidden" />
          Asked Questions
        </h2>
        <div className="border-t border-forest/30">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div key={q} className="border-b border-forest/30">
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
                    className="group flex w-full items-start justify-between gap-6 py-5 text-left font-display text-[clamp(1.1875rem,1.1rem+0.5vw,1.5rem)] leading-snug tracking-[-0.02em] sm:py-6"
                  >
                    <span className="transition-[translate] duration-300 group-hover:translate-x-1.5">{q}</span>
                    <span aria-hidden className="relative mt-1.5 size-4 shrink-0">
                      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-terra" />
                      <span className={`absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-terra transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                      <p className="lede max-w-2xl pr-10 pb-8 text-moss">{a}</p>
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
