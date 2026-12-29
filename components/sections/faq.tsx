"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { ease } from "../ui/motion";

const faqs = [
  {
    q: "What exactly is Roof Engine AI?",
    a: "An all-in-one marketing and lead management system built exclusively for roofing contractors. It combines advertising, a dedicated landing page, an AI Sales Assistant, automated follow-ups, appointment scheduling, and CRM.",
  },
  {
    q: "Does Roof Engine AI generate leads or just manage them?",
    a: "Both. Google and Meta advertising brings in inquiries, and built-in tools help you capture, engage, and follow up with them.",
  },
  {
    q: "How does the AI Sales Assistant work?",
    a: "It replies to homeowners, answers their first questions, and collects key project details to move the conversation forward.",
  },
  {
    q: "Will it follow up with homeowners automatically?",
    a: "Yes. Automated messages help keep homeowners engaged, so you are not relying only on manual calls and texts.",
  },
  {
    q: "Is Roof Engine designed specifically for roofing businesses?",
    a: "Yes. The whole system is built around how roofing contractors take a homeowner from inquiry to inspection.",
  },
  {
    q: "Do I need to manage multiple marketing tools?",
    a: "Roof Engine brings the key parts of your marketing and lead management together in one connected system.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-title" className="section-y">
      <div id="faqs" className="shell grid scroll-mt-10 gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <h2 id="faq-title" className="h2 lg:sticky lg:top-28 lg:self-start">
          Frequently <br className="max-lg:hidden" />
          Asked Questions
        </h2>
        <div className="space-y-2.5">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div key={q} className={`rounded-xl border transition-colors duration-300 ${isOpen ? "border-[#c9dcf5] bg-mist" : "border-line hover:border-[#b9cfee]"}`}>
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
                    className="flex w-full items-center justify-between gap-5 rounded-xl px-5 py-4.5 text-left text-[17px] leading-snug font-semibold tracking-[-0.01em] sm:px-6"
                  >
                    {q}
                    <span aria-hidden className="relative size-3.5 shrink-0">
                      <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-action" />
                      <span className={`absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-action transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                      <p className="max-w-2xl px-5 pb-5 text-[16px] leading-relaxed text-pretty text-body sm:px-6">{a}</p>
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
