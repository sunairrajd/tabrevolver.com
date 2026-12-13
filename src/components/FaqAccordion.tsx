"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import type { FaqItem } from "@/lib/constants";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/8 rounded-2xl border border-black/8 bg-white">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="px-6 py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                const nextOpen = isOpen ? null : idx;
                setOpenIndex(nextOpen);
                trackEvent("clicked_faq_toggle", {
                  question: faq.question,
                  expanded: nextOpen !== null,
                });
              }}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-base font-semibold text-[#1A1A1A]">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pt-3 text-sm leading-relaxed text-neutral-600">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
