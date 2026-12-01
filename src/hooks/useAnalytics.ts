declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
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

  const trackEvent = (
    category: string,
    action: string,
    label?: string,
    extras: Record<string, unknown> = {},
  ) => {
    if (!ensureGtag()) return;
    window.gtag("event", action, {
      event_category: category,
      event_label: label ?? "",
      ...extras,
    });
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

  const trackLeadSubmit = ({ formId, method, pagePath, helpIntent }: LeadPayload) => {
    if (!ensureGtag()) return;
    window.gtag("event", KEY_EVENT_NAMES.lead, {
      event_category: "lead",
      event_label: `${formId}_form_success`,
      form_id: formId,
      method: method ?? `${formId}_form`,
      page_path: pagePath ?? (typeof window !== "undefined" ? window.location.pathname : ""),
      help_intent: helpIntent ?? "",
      currency: "INR",
      value: 1,
    });
  };

  // Backward-compatible alias used by existing demo form.
  const trackDemoRequest = () => trackLeadSubmit({ formId: "demo" });

  return { trackEvent, trackCtaClick, trackLeadSubmit, trackDemoRequest };
}
