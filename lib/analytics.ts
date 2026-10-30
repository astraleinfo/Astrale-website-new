import { sendGAEvent } from "@next/third-parties/google";
import { site } from "./site";

/** Sends a GA4 event; a no-op when no measurement ID is configured. */
export function track(event: string, params: Record<string, string | number> = {}) {
  if (!site.gaId || typeof window === "undefined") return;
  sendGAEvent("event", event, params);
}
