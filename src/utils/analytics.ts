declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type NovuxConversionEvent =
  | 'click_whatsapp_cta'
  | 'submit_lead_form'
  | 'open_demo_app'
  | 'view_data_portfolio_case';

export function trackEvent(
  eventName: NovuxConversionEvent,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    } else {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName, ...params });
    }
  } catch {
    // Non-blocking telemetry safeguard
  }
}

const DEMO_HOSTS = [
  'cpc.novuxops.com',
  'pricing.novuxops.com',
  'ares.novuxops.com',
  'cot.novuxops.com',
];

let initialized = false;

export function initConversionTelemetry(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  document.addEventListener(
    'click',
    (ev) => {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest?.('a') as HTMLAnchorElement | null;
      if (!anchor || !anchor.href) return;

      const href = anchor.href;
      if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
        trackEvent('click_whatsapp_cta', {
          link_url: href.slice(0, 120),
          page_path: window.location.pathname,
        });
        return;
      }

      try {
        const url = new URL(href);
        if (DEMO_HOSTS.includes(url.hostname)) {
          trackEvent('open_demo_app', {
            app_host: url.hostname,
            page_path: window.location.pathname,
          });
          return;
        }
        if (url.pathname.includes('/portafolio-datos')) {
          trackEvent('view_data_portfolio_case', {
            target_path: url.pathname,
            page_path: window.location.pathname,
          });
        }
      } catch {
        // Ignore non-standard hrefs (mailto:, tel:, #)
      }
    },
    { passive: true }
  );
}
