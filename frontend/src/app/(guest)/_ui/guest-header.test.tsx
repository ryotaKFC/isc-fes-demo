import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { GuestHeader } from "./guest-header";

const mocks = vi.hoisted(() => ({
  cookies: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: mocks.cookies,
}));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <span aria-label={alt} />,
}));

vi.mock("./guest-store-call-link", () => ({
  GuestStoreCallLink: () => null,
}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

it("デモモードではセッションCookieなしで店舗画面への導線を表示する", async () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");
  mocks.cookies.mockResolvedValue({ has: () => false });

  const markup = renderToStaticMarkup(await GuestHeader());

  expect(markup).toContain("店舗へ");
  expect(markup).toContain('href="/member/stores"');
  expect(mocks.cookies).toHaveBeenCalledOnce();
});
