import { expect, it } from "vitest";
import { storeListUrl } from "@/shared/config";
import { getDemoLoginUrl } from "./get-demo-login-url";

it("指定された内部パスを返す", () => {
  expect(getDemoLoginUrl("/admin/store-applications?status=pending")).toBe(
    "/admin/store-applications?status=pending",
  );
});

it.each([
  undefined,
  "",
  "stores",
  "https://example.com",
  "//example.com",
  "/\\example.com",
])("不正または外部の遷移先 %s は店舗一覧へ戻す", (redirectTo) => {
  expect(getDemoLoginUrl(redirectTo)).toBe(storeListUrl());
});
