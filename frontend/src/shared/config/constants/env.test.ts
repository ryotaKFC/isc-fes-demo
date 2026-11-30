import { afterEach, expect, it, vi } from "vitest";
import { getApiBaseUrl } from "./env";

afterEach(() => {
  vi.unstubAllEnvs();
});

it("デモモードではAPIのベースURLを参照しない", () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "");

  expect(() => getApiBaseUrl()).toThrow(
    "デモモードではNEXT_PUBLIC_API_BASE_URLを使用できません",
  );
});
