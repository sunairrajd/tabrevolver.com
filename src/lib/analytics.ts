export type AnalyticsParams = Record<
  string,
  string | number | boolean | undefined
>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Emit an event to both GTM's dataLayer (Custom Event) and gtag('event', ...).
 */
export function trackEvent(event: string, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];

  const payload: Record<string, string | number | boolean> = {
    page_path: window.location.pathname,
  };

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      payload[key] = value;
    }
  }

  // GTM Custom Event trigger payload
  window.dataLayer.push({
    event,
    ...payload,
  });

  // GA4 / gtag event payload
  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  }
}
