import { getApiBaseUrl, isDemoMode, websocketOrdersUrl } from "@/shared/config";

export function getOrderEventsUrl(enabled: boolean) {
  if (!enabled || isDemoMode()) {
    return null;
  }

  const url = new URL(websocketOrdersUrl(), getApiBaseUrl());
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";

  return url.toString();
}
