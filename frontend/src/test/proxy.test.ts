import { afterEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "../../proxy";

afterEach(() => {
  vi.unstubAllEnvs();
});

it("デモモードではセッションCookieなしで認証対象ページを通す", () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");
  const request = new NextRequest(
    "https://example.com/admin/store-applications",
  );

  const response = proxy(request);

  expect(response.headers.get("x-middleware-next")).toBe("1");
});
