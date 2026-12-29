export type TrackEvent =
  | "cta_click"
  | "form_start"
  | "form_step_complete"
  | "form_submit_success"
  | "form_submit_error"
  | "faq_toggle";

type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const ids = {
  gtm: process.env.NEXT_PUBLIC_GTM_ID,
  ga4: process.env.NEXT_PUBLIC_GA4_ID,
  ads: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  adsLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL,
  pixel: process.env.NEXT_PUBLIC_META_PIXEL_ID,
};

/** Never pass names, emails, phone numbers or free text here. */
export function track(event: TrackEvent, params: Params = {}) {
  (window.dataLayer ??= []).push({ event, ...params });
  window.gtag?.("event", event, params);
  window.fbq?.("trackCustom", event, params);
}

/** Call only after the server has confirmed the lead was delivered. */
export function trackLead(submissionId: string) {
  track("form_submit_success", { submission_id: submissionId });
  window.gtag?.("event", "generate_lead", { transaction_id: submissionId });
  if (ids.ads && ids.adsLabel) {
    window.gtag?.("event", "conversion", { send_to: `${ids.ads}/${ids.adsLabel}`, transaction_id: submissionId });
  }
  window.fbq?.("track", "Lead", {}, { eventID: submissionId });
}
