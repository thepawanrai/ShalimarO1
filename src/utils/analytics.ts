export type AnalyticsEventName =
  | 'page_view'
  | 'project_card_click'
  | 'project_detail_view'
  | 'project_search'
  | 'project_filter_used'
  | 'project_comparison_started'
  | 'project_comparison_completed'
  | 'brochure_request'
  | 'whatsapp_click'
  | 'phone_click'
  | 'site_visit_request'
  | 'lead_form_started'
  | 'lead_form_submitted'
  | 'lead_form_failed';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const GA4_ID = (import.meta.env.VITE_GA4_ID || '').trim();
const GTM_ID = (import.meta.env.VITE_GTM_ID || '').trim();
const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID || '').trim();
const GOOGLE_ADS_ID = (import.meta.env.VITE_GOOGLE_ADS_ID || '').trim();
const GOOGLE_ADS_LABEL = (import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LABEL || '').trim();

let initialized = false;

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];

  if (GTM_ID && /^GTM-[A-Z0-9]+$/i.test(GTM_ID)) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(s);
  }

  const primaryGtagId = GA4_ID || GOOGLE_ADS_ID;
  if (primaryGtagId && /^(G|AW)-[A-Z0-9]+$/i.test(primaryGtagId)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`;
    document.head.appendChild(s);

    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    if (GA4_ID && /^G-[A-Z0-9]+$/i.test(GA4_ID)) {
      window.gtag('config', GA4_ID, { send_page_view: false });
    }
    if (GOOGLE_ADS_ID && /^AW-[A-Z0-9]+$/i.test(GOOGLE_ADS_ID)) {
      window.gtag('config', GOOGLE_ADS_ID);
    }
  }

  if (META_PIXEL_ID && /^\d+$/.test(META_PIXEL_ID)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);

    const fbqQueue: unknown[] = [];
    const fbqFn = (...args: unknown[]) => {
      fbqQueue.push(args);
    };
    window.fbq = fbqFn;
    window.fbq('init', META_PIXEL_ID);
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;

  // Sanitize out any accidental PII keys
  const safeParams: Record<string, string | number | boolean> = {};
  const blocked = new Set(['name', 'mobile', 'phone', 'email', 'message']);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && !blocked.has(k.toLowerCase())) {
      safeParams[k] = v;
    }
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...safeParams,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams);
    if (
      (eventName === 'lead_form_submitted' || eventName === 'site_visit_request') &&
      GOOGLE_ADS_ID &&
      GOOGLE_ADS_LABEL
    ) {
      window.gtag('event', 'conversion', {
        send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LABEL}`,
      });
    }
  }

  if (typeof window.fbq === 'function') {
    if (eventName === 'page_view') {
      window.fbq('track', 'PageView');
    } else if (
      eventName === 'lead_form_submitted' ||
      eventName === 'site_visit_request'
    ) {
      window.fbq('track', 'Lead', safeParams);
    } else {
      window.fbq('trackCustom', eventName, safeParams);
    }
  }
}
