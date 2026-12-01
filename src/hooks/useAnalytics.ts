declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
    __kiduartGaReady?: boolean;
  }
}

type LeadPayload = {
  formId: "demo" | "contact";
  method?: string;
  pagePath?: string;
  helpIntent?: string;
};

const KEY_EVENT_NAMES = {
  lead: "generate_lead",
  cta: "cta_click",
} as const;

const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_ID;

export function useAnalytics() {
  const ensureGtag = () => {
    if (typeof window === "undefined") return false;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      } as Window["gtag"];
    }
    return true;
  };

  const withSendTo = (payload: Record<string, unknown>) =>
    GA4_MEASUREMENT_ID
      ? { ...payload, send_to: GA4_MEASUREMENT_ID }
      : payload;

  const trackEvent = (
    category: string,
    action: string,
    label?: string,
    extras: Record<string, unknown> = {},
  ) => {
    if (!ensureGtag()) return;
    window.gtag(
      "event",
      action,
      withSendTo({
        event_category: category,
        event_label: label ?? "",
        ...extras,
      }),
    );
  };

  const trackCtaClick = (
    label: string,
    location: string,
    destination?: string,
  ) => {
    trackEvent("cta", KEY_EVENT_NAMES.cta, label, {
      location,
      destination: destination ?? "",
      page_path: typeof window !== "undefined" ? window.location.pathname : "",
      engagement_type: "cta",
    });
  };

  const trackLeadSubmit = ({
    formId,
    method,
    pagePath,
    helpIntent,
  }: LeadPayload) => {
    if (!ensureGtag()) return;
    window.gtag(
      "event",
      KEY_EVENT_NAMES.lead,
      withSendTo({
        event_category: "lead",
        event_label: `${formId}_form_success`,
        form_id: formId,
        method: method ?? `${formId}_form`,
        page_path:
          pagePath ??
          (typeof window !== "undefined" ? window.location.pathname : ""),
        help_intent: helpIntent ?? "",
        currency: "INR",
        value: 1,
      }),
    );
  };

  // Backward-compatible alias used by existing demo form.
  const trackDemoRequest = () => trackLeadSubmit({ formId: "demo" });

  return { trackEvent, trackCtaClick, trackLeadSubmit, trackDemoRequest };
}
