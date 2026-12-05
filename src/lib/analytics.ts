export type AnalyticsParams = Record<
  string,
  string | number | boolean | undefined
>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Push a structured event to GTM's dataLayer safely.
 */
export function trackEvent(event: string, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];

  const cleaned: Record<string, unknown> = {
    event,
    page_path: window.location.pathname,
  };

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleaned[key] = value;
    }
  }

  window.dataLayer.push(cleaned);
}
