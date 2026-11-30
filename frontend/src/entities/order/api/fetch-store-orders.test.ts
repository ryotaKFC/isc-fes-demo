import { demoStores } from "@/shared/api";
import { beforeEach, expect, it, vi } from "vitest";
import { OrderStatus } from "../model/types";
import { storeOrdersQueryOptions } from "./fetch-store-orders";

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");
});

it("デモモードでは固定注文を再取得しない", () => {
  const options = storeOrdersQueryOptions(demoStores[0]!.id, [
    OrderStatus.Pending,
  ]);

  expect(options.staleTime).toBe(Infinity);
  expect(options.refetchInterval).toBe(false);
});

it("通常モードでは注文を10秒ごとに再取得する", () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "api-test");

  const options = storeOrdersQueryOptions(demoStores[0]!.id, [
    OrderStatus.Pending,
  ]);

  expect(options.staleTime).toBe(10_000);
  expect(options.refetchInterval).toBe(10_000);
});
