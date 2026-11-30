import { afterEach, expect, it, vi } from "vitest";
import { createApiClient } from "./client";

afterEach(() => {
  vi.unstubAllEnvs();
});

it("デモモードではAPIクライアントを作成しない", async () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");

  await expect(createApiClient()).rejects.toThrow(
    "デモモードではAPIクライアントを作成できません",
  );
});
