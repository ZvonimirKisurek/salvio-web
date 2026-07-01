/**
 * Conversion events (defined before the restyle, per the CRO spec §2.6).
 * Every page has exactly one primary conversion and it is measurable.
 *
 * Events are pushed to window.dataLayer (GTM-compatible). Wire your
 * analytics tool there; nothing else in the app needs to change.
 */

export type ConversionEvent =
  | "signup"
  | "upload_completed"
  | "first_search_completed"
  | "feedback_submitted"
  | "demo_booked";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function track(
  event: ConversionEvent,
  props: Record<string, unknown> = {},
): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ts: new Date().toISOString(), ...props });
  if (import.meta.env.DEV) {
    console.debug("[analytics]", event, props);
  }
}
