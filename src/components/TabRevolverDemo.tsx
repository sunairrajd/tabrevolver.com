"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RefreshCw, SkipForward } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface DemoTab {
  id: string;
  title: string;
  url: string;
  intervalSec: number;
  badge: string;
  metricLabel: string;
  metricValue: string;
  metricDelta: string;
  bars: number[];
  accentBg: string;
}

const DEMO_TABS: DemoTab[] = [
  {
    id: "grafana",
    title: "Grafana • Infra",
    url: "grafana.internal/d/prod-cluster",
    intervalSec: 5,
    badge: "99.98% Uptime",
    metricLabel: "API P95 Latency",
    metricValue: "42 ms",
    metricDelta: "-6.4% vs 24h",
    bars: [48, 62, 55, 70, 52, 44, 58, 42, 46, 39, 44, 42],
    accentBg: "bg-emerald-500",
  },
  {
    id: "stripe",
    title: "Stripe • Revenue",
    url: "dashboard.stripe.com/overview",
    intervalSec: 6,
    badge: "Live Sync",
    metricLabel: "Gross Volume (Today)",
    metricValue: "$28,490",
    metricDelta: "+14.2% vs yesterday",
    bars: [35, 42, 48, 54, 60, 58, 68, 72, 76, 81, 88, 94],
    accentBg: "bg-[#C3E046]",
  },
  {
    id: "ga4",
    title: "GA4 • Traffic",
    url: "analytics.google.com/realtime",
    intervalSec: 5,
    badge: "Auto-Scroll On",
    metricLabel: "Active Users Right Now",
    metricValue: "1,482",
    metricDelta: "+22% organic",
    bars: [40, 52, 65, 58, 74, 80, 72, 86, 90, 82, 88, 96],
    accentBg: "bg-sky-500",
  },
  {
    id: "uptime",
    title: "Uptime • Status",
    url: "status.tabrevolver.com",
    intervalSec: 4,
    badge: "Auto-Reload On",
    metricLabel: "Global Edge Checks",
    metricValue: "24 / 24 OK",
    metricDelta: "0 incidents",
    bars: [95, 96, 98, 97, 99, 98, 100, 99, 98, 100, 99, 100],
    accentBg: "bg-amber-400",
  },
];

interface TabRevolverDemoProps {
  labels: {
    activeLabelPrefix: string;
    paused: string;
    streamTitle: string;
    streamSubtitle: string;
    rotatingSuffix: string;
  };
}

export function TabRevolverDemo({ labels }: TabRevolverDemoProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);

  const currentTab = DEMO_TABS[activeIndex];
  const durationMs = currentTab.intervalSec * 1000;

  useEffect(() => {
    if (!isPlaying) return;

    const tickMs = 100;
    const timer = setInterval(() => {
      setElapsedMs((prev) => {
        if (prev + tickMs >= durationMs) {
          setActiveIndex((idx) => (idx + 1) % DEMO_TABS.length);
          return 0;
        }
        return prev + tickMs;
      });
    }, tickMs);

    return () => clearInterval(timer);
  }, [isPlaying, durationMs]);

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setElapsedMs(0);
    trackEvent("clicked_demo_tab", { tab_id: DEMO_TABS[index].id });
  };

  const nextTab = () => {
    const nextIdx = (activeIndex + 1) % DEMO_TABS.length;
    setActiveIndex(nextIdx);
    setElapsedMs(0);
    trackEvent("clicked_demo_next", { tab_id: DEMO_TABS[nextIdx].id });
  };

  const progressPct = Math.min(100, (elapsedMs / durationMs) * 100);
  const secondsLeft = Math.max(
    1,
    Math.ceil((durationMs - elapsedMs) / 1000)
  );

  return (
    <div
      className="rounded-3xl border border-black/10 bg-[#FAFAFA] p-2 sm:p-3 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.12)]"
      aria-label="Interactive Tab Revolver browser preview"
    >
      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
        {/* Browser Chrome Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/8 bg-[#F4F4F5] px-3 pt-2.5 pb-0">
          <div className="flex items-center gap-1.5 pb-2.5 pl-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          </div>

          {/* Browser Tabs */}
          <div
            className="flex flex-1 items-end gap-1 overflow-x-auto px-2"
            role="tablist"
            aria-label="Simulated browser tabs"
          >
            {DEMO_TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTab(idx)}
                  className={`group relative flex items-center gap-2 rounded-t-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-white text-[#1A1A1A] shadow-[0_-1px_4px_rgba(0,0,0,0.04)]"
                      : "text-neutral-500 hover:bg-black/5 hover:text-neutral-800"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? tab.accentBg : "bg-neutral-300"
                    }`}
                  />
                  <span>{tab.title}</span>
                  <span className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500">
                    {tab.intervalSec}s
                  </span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 h-0.5 bg-[#1A1A1A] transition-[width] duration-100"
                      style={{ width: `${progressPct}%` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Extension Popup Pill */}
          <div className="mb-2 flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-2.5 py-1 shadow-xs">
            <span
              className={`h-2 w-2 rounded-full ${
                isPlaying ? "bg-[#84CC16] animate-pulse" : "bg-neutral-400"
              }`}
            />
            <span className="font-mono text-[11px] font-semibold text-neutral-800">
              {isPlaying ? `${secondsLeft}s` : labels.paused}
            </span>
            <button
              type="button"
              onClick={() => {
                const next = !isPlaying;
                setIsPlaying(next);
                trackEvent("clicked_demo_play_pause", { state: next ? "play" : "pause" });
              }}
              aria-label={isPlaying ? "Pause rotation" : "Resume rotation"}
              className="rounded-full p-1 text-neutral-700 hover:bg-neutral-100"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={nextTab}
              aria-label="Skip to next tab"
              className="rounded-full p-1 text-neutral-700 hover:bg-neutral-100"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Address Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-black/6 bg-white px-4 py-2 text-xs text-neutral-500">
          <div className="flex items-center gap-2 truncate rounded-lg bg-[#F5F5F4] px-3 py-1.5 font-mono text-[11px] text-neutral-600 flex-1 max-w-md">
            <span className="text-emerald-600">https://</span>
            <span className="truncate">{currentTab.url}</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[11px] font-medium text-neutral-500">
            <RefreshCw className="h-3 w-3 text-neutral-400" />
            <span>{currentTab.badge}</span>
          </div>
        </div>

        {/* Simulated Dashboard Viewport */}
        <div className="grid gap-6 bg-white p-6 sm:p-8 md:grid-cols-12 items-center">
          <div className="md:col-span-5 space-y-3 text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-[#1A1A1A]">
              {labels.activeLabelPrefix} {activeIndex + 1} / {DEMO_TABS.length}
            </span>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1A1A1A]">
              {currentTab.title}
            </h3>
            <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
              {currentTab.metricLabel}
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1A1A] font-mono">
                {currentTab.metricValue}
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                {currentTab.metricDelta}
              </span>
            </div>
            <p className="text-xs text-neutral-500 pt-1">
              <strong className="text-neutral-800">
                {currentTab.intervalSec}s
              </strong>{" "}
              — {labels.rotatingSuffix}
            </p>
          </div>

          {/* Mini Chart Bars */}
          <div className="md:col-span-7 rounded-2xl border border-black/6 bg-[#FAFAFA] p-5">
            <div className="mb-3 flex items-center justify-between text-xs text-neutral-500">
              <span className="font-medium text-neutral-700">
                {labels.streamTitle}
              </span>
              <span className="font-mono">{labels.streamSubtitle}</span>
            </div>
            <div className="flex h-32 items-end gap-2">
              {currentTab.bars.map((height, i) => (
                <div
                  key={`${currentTab.id}-${i}`}
                  className="flex-1 rounded-t-md bg-neutral-200/80 overflow-hidden flex items-end h-full"
                >
                  <div
                    className={`w-full rounded-t-md transition-all duration-500 ${currentTab.accentBg}`}
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
