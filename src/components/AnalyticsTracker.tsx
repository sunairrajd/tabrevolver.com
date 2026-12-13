"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Global delegated click listener for CTAs, navigation, and outbound links.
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
          cta_location: trackedEl.dataset.trackLocation,
          cta_label:
            trackedEl.dataset.trackLabel ||
            trackedEl.textContent?.trim().slice(0, 80),
          destination_url: href,
          locale: document.documentElement.lang || "en",
        });
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      const label = anchor.textContent?.trim().slice(0, 80);

      if (href.includes("chromewebstore.google.com")) {
        trackEvent("clicked_download_cta", {
          cta_location: anchor.closest("header")
            ? "header"
            : anchor.closest("footer")
              ? "footer"
              : "page_body",
          cta_label: label,
          destination_url: href,
          locale: document.documentElement.lang || "en",
        });
      } else if (href.startsWith("http") && !href.includes("tabrevolver.com")) {
        trackEvent("clicked_outbound_link", {
          cta_label: label,
          destination_url: href,
        });
      }
    };

    document.addEventListener("click", handleClick, { capture: true, passive: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
}
