import { afterEach, expect, it, vi } from "vitest";
import { getOrderEventsUrl } from "./get-order-events-url";

afterEach(() => {
  vi.unstubAllEnvs();
});

it("デモモードではAPIのベースURLなしでWebSocketを無効化する", () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "");

  expect(getOrderEventsUrl(true)).toBeNull();
});

it("購読が無効ならAPIのベースURLを参照しない", () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "api-test");
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "");

  expect(getOrderEventsUrl(false)).toBeNull();
});

it("通常モードではAPIのベースURLからWebSocket URLを作る", () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "api-test");
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.example.com");

  expect(getOrderEventsUrl(true)).toBe("wss://api.example.com/ws/orders");
});
