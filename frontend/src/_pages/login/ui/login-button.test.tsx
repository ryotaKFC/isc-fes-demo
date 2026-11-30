import { afterEach, expect, it, vi } from "vitest";
import { LoginButton } from "./login-button";

afterEach(() => {
  vi.unstubAllEnvs();
});

it("デモモードではGoogle認証ではなく確認対象画面へ遷移する", () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");

  const button = LoginButton({ redirectTo: "/admin/store-applications" });

  expect(button.props.href).toBe("/admin/store-applications");
});
