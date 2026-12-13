"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import type { TestimonialItem } from "@/lib/constants";

export function TestimonialsCarousel({ items }: { items: TestimonialItem[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];

  const prev = () => {
    const nextIdx = (index - 1 + items.length) % items.length;
    setIndex(nextIdx);
    trackEvent("clicked_testimonial_nav", {
      direction: "prev",
      author: items[nextIdx].author,
    });
  };
  const next = () => {
    const nextIdx = (index + 1) % items.length;
    setIndex(nextIdx);
    trackEvent("clicked_testimonial_nav", {
      direction: "next",
      author: items[nextIdx].author,
    });
  };

  return (
    <div className="relative overflow-hidden rounded-[24px] border border-black/8 bg-white p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.03)] text-center">
      <div className="mb-5 flex justify-center gap-1" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-amber-400 text-amber-400"
            aria-hidden="true"
          />
        ))}
      </div>

      <blockquote className="mx-auto min-h-[88px] max-w-2xl flex items-center justify-center">
        <p className="text-base sm:text-lg font-medium leading-relaxed text-neutral-800 italic">
          &ldquo;{current.quote}&rdquo;
        </p>
      </blockquote>

      <div className="mt-6 flex items-center justify-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-black/8 bg-neutral-100 text-xs font-semibold text-neutral-800">
          {current.initial}
        </div>
        <div className="text-left">
          <span className="block text-sm font-semibold text-neutral-900">
            {current.author}
          </span>
          <span className="block text-xs text-neutral-500">
            {current.source}
          </span>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous review"
          className="rounded-full border border-black/10 p-1.5 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-black"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.author}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show review by ${item.author}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-[#1A1A1A]" : "w-1.5 bg-neutral-300"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next review"
          className="rounded-full border border-black/10 p-1.5 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-black"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
