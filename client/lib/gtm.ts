// Google Tag Manager dataLayer helpers.
// The GTM container itself is loaded by the snippet in index.html.

type DataLayerEvent = { event: string } & Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function pushDataLayer(event: string, params: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params } satisfies DataLayerEvent);
}

export type LeadForm = "booking" | "contact";

export const THANK_YOU_PATH: Record<LeadForm, string> = {
  booking: "/thank-you/booking",
  contact: "/thank-you/contact",
};

// Passed to the thank-you page through router state (never the URL).
export type ThankYouState = {
  form: LeadForm;
  submissionId: string;
  phone?: string;
  email?: string;
  service?: string;
  sourcePage: string;
};

/** Normalise an Indian phone number to E.164 (+91XXXXXXXXXX) for enhanced conversions. */
export function toE164(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `+91${digits.slice(1)}`;
  return undefined;
}
