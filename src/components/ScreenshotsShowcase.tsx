"use client";

import Image from "next/image";
import { useState } from "react";

interface ScreenshotItem {
  id: string;
  label: string;
  title: string;
  description: string;
  src: string;
  alt: string;
}

const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: "auto-rotate",
    label: "Extension Popup",
    title: "Auto-rotate tabs in one click",
    description:
      "Switch between fixed intervals (5s, 10s, 30s) or custom per-tab schedules directly from the Chrome & Edge toolbar.",
    src: "/screenshots/screen-3.png",
    alt: "Tab Revolver Chrome extension popup showing fixed and custom interval rotation controls",
  },
  {
    id: "custom-intervals",
    label: "Custom Intervals",
    title: "Set custom intervals per tab",
    description:
      "Assign exact durations in seconds to each URL in your playlist and toggle individual tabs on or off anytime.",
    src: "/screenshots/screen-4.png",
    alt: "Tab Revolver custom intervals per tab editor showing individual second timers",
  },
  {
    id: "playlists",
    label: "Tab Playlists",
    title: "Save tabs as reusable playlists",
    description:
      "Organize dashboards for Growth Initiatives, Scorecards, Launch Plans, or Announcements and launch them in one click.",
    src: "/screenshots/screen-1.png",
    alt: "Tab Revolver saved playlists grid with preview, rename, and duplicate options",
  },
  {
    id: "sync",
    label: "Device Sync",
    title: "Sync playlists across devices",
    description:
      "Sign in to sync your saved tab playlists between your workstation, laptop, and office TVs.",
    src: "/screenshots/screen-2.png",
    alt: "Tab Revolver extension syncing playlists across devices and web app",
  },
];

export function ScreenshotsShowcase() {
  const [activeId, setActiveId] = useState(SCREENSHOTS[0].id);
  const current =
    SCREENSHOTS.find((item) => item.id === activeId) ?? SCREENSHOTS[0];

  return (
    <div className="space-y-6">
      {/* Selector Pills */}
      <div
        className="flex flex-wrap items-center justify-center gap-2"
        role="tablist"
        aria-label="Tab Revolver product screenshots"
      >
        {SCREENSHOTS.map((item) => {
          const isActive = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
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

      {/* Main Screenshot Frame */}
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
          <span className="shrink-0 rounded-full bg-[#C3E046]/45 px-3 py-1 text-xs font-semibold text-[#1A1A1A]">
            Chrome Web Store
          </span>
        </div>
      </div>
    </div>
  );
}
