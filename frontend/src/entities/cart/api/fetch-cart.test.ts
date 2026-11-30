import { buildDemoUpdatedCart, demoCarts } from "@/shared/api";
import { cartKey } from "@/shared/config";
import { dehydrate, hydrate, QueryClient } from "@tanstack/react-query";
import { beforeEach, expect, it, vi } from "vitest";
import { fetchCartQueryOptions, prefetchCartQuery } from "./fetch-cart";

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");
});

it("デモモードではカートを再取得しない", () => {
  const options = fetchCartQueryOptions(demoCarts[0]!.storeId);

  expect(options.staleTime).toBe(Infinity);
});

it("通常モードではカートを常に再検証する", () => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "api-test");

  const options = fetchCartQueryOptions(demoCarts[0]!.storeId);

  expect(options.staleTime).toBe(0);
});

it("画面遷移時のfixtureで更新済みカートを上書きしない", async () => {
  const initialCart = demoCarts[0]!;
  const serverQueryClient = new QueryClient();
  await prefetchCartQuery(serverQueryClient, initialCart.storeId);
  const dehydratedState = dehydrate(serverQueryClient);

  expect(
    serverQueryClient.getQueryState(cartKey(initialCart.storeId))
      ?.dataUpdatedAt,
  ).toBe(0);

  const browserQueryClient = new QueryClient();
  const updatedCart = buildDemoUpdatedCart(initialCart.storeId, {
    expectedVersion: initialCart.version,
    items: [],
  });
  browserQueryClient.setQueryData(cartKey(initialCart.storeId), updatedCart);

  hydrate(browserQueryClient, dehydratedState);

  expect(browserQueryClient.getQueryData(cartKey(initialCart.storeId))).toEqual(
    updatedCart,
  );
});
