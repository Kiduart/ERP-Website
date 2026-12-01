import Script from "next/script";

const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_ID;

function isAnalyticsEnabled() {
  return process.env.NODE_ENV === "production" && Boolean(GA4_MEASUREMENT_ID);
}

/**
 * Load GA4 early enough that CTA/lead events are not lost.
 * Previous interaction/timeout deferral queued events before `gtag('config')`,
 * so GA4 never received `generate_lead` / `cta_click` with those exact names.
 */
export function GoogleAnalytics() {
  if (!isAnalyticsEnabled()) {
    return null;
  }

  return (
    <>
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          (function () {
            var host = window.location.hostname;
            if (host === 'localhost' || host === '127.0.0.1') return;
            if (typeof navigator !== 'undefined' && navigator.webdriver) return;

            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA4_MEASUREMENT_ID}', {
              send_page_view: true
            });
            window.__kiduartGaReady = true;
            window.dispatchEvent(new Event('kiduart-ga-ready'));
          })();
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-bootstrap" strategy="afterInteractive">
        {`
          (function () {
            try {
              var params = new URLSearchParams(window.location.search);
              if (params.get('ga_key_events') !== '1') return;
              if (typeof window.gtag !== 'function') return;
              if (sessionStorage.getItem('kiduart_ga_key_events_bootstrapped') === '1') return;
              sessionStorage.setItem('kiduart_ga_key_events_bootstrapped', '1');

              window.gtag('event', 'cta_click', {
                event_category: 'cta',
                event_label: 'ga_key_events_bootstrap',
                location: 'ga_bootstrap',
                destination: window.location.pathname,
                page_path: window.location.pathname,
                engagement_type: 'cta',
                send_to: '${GA4_MEASUREMENT_ID}'
              });
              window.gtag('event', 'generate_lead', {
                event_category: 'lead',
                event_label: 'ga_key_events_bootstrap',
                form_id: 'demo',
                method: 'ga_bootstrap',
                page_path: window.location.pathname,
                help_intent: 'bootstrap_key_events',
                currency: 'INR',
                value: 1,
                send_to: '${GA4_MEASUREMENT_ID}'
              });
            } catch (e) {}
          })();
        `}
      </Script>
    </>
  );
}
