"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Global delegated click listener for links and elements tagged with data-track.
 * Keeps Server Components free of client wrappers while capturing CTA and nav clicks.
 */
export function AnalyticsTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const trackedEl = target.closest<HTMLElement>("[data-track]");
      if (trackedEl) {
        const eventName = trackedEl.dataset.track;
        if (!eventName) return;

        const href =
          trackedEl instanceof HTMLAnchorElement
            ? trackedEl.getAttribute("href") ?? undefined
            : undefined;

        trackEvent(eventName, {
          location: trackedEl.dataset.trackLocation,
          label:
            trackedEl.dataset.trackLabel ||
            trackedEl.textContent?.trim().slice(0, 80),
          href,
          locale: document.documentElement.lang || "en",
        });
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      const label = anchor.textContent?.trim().slice(0, 80);

      if (href.includes("chromewebstore.google.com")) {
        trackEvent("cta_install_click", {
          location: anchor.closest("header")
            ? "header"
            : anchor.closest("footer")
              ? "footer"
              : "page_body",
          label,
          href,
          locale: document.documentElement.lang || "en",
        });
      } else if (href.startsWith("http") && !href.includes("tabrevolver.com")) {
        trackEvent("outbound_click", {
          label,
          href,
        });
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
