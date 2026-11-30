import { afterEach, expect, it, vi } from "vitest";
import { demoAccount } from "@/shared/api";
import { AccountRole } from "../model/types";
import { fetchCurrentAccount } from "./fetch-current-account";

const mocks = vi.hoisted(() => ({
  createApiClient: vi.fn(),
}));

vi.mock("@/shared/api", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/shared/api")>();
  return { ...actual, createApiClient: mocks.createApiClient };
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

it("デモモードではセッションCookieなしで固定Adminを返す", async () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");

  const account = await fetchCurrentAccount();

  expect(account).toEqual(demoAccount);
  expect(account?.role).toBe(AccountRole.Admin);
  expect(mocks.createApiClient).not.toHaveBeenCalled();
});
