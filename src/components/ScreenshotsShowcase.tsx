"use client";

import Image from "next/image";
import { useState } from "react";
import { ChromeWebStoreIcon } from "@/components/BrandIcons";
import { trackEvent } from "@/lib/analytics";

interface ScreenshotItem {
  id: string;
  label: string;
  title: string;
  description: string;
  src: string;
  alt: string;
}

interface ScreenshotsShowcaseProps {
  tabs: ScreenshotItem[];
  badge: string;
}

export function ScreenshotsShowcase({ tabs, badge }: ScreenshotsShowcaseProps) {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const current = tabs.find((item) => item.id === activeId) ?? tabs[0];

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap items-center justify-center gap-2"
        role="tablist"
        aria-label="Tab Revolver product screenshots"
      >
        {tabs.map((item) => {
          const isActive = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveId(item.id);
                trackEvent("clicked_screenshot_tab", { screenshot_id: item.id });
              }}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#1A1A1A] text-white shadow-xs"
                  : "border border-black/10 bg-white text-neutral-600 hover:border-black/20 hover:text-[#1A1A1A]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-3xl border border-black/10 bg-white p-2 sm:p-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.12)]">
        <div className="relative overflow-hidden rounded-2xl border border-black/6 bg-[#F5F5F0]">
          <Image
            src={current.src}
            alt={current.alt}
            width={1280}
            height={800}
            sizes="(max-width: 768px) 100vw, 1024px"
            className="h-auto w-full object-cover"
          />
        </div>
        <div className="flex flex-col items-start justify-between gap-2 px-3 pt-4 pb-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-semibold text-[#1A1A1A]">
              {current.title}
            </h3>
            <p className="mt-0.5 text-sm text-neutral-600">
              {current.description}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-[#1A1A1A]">
            <ChromeWebStoreIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{badge}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
