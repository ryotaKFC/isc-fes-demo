import { demoGuestOrders } from "@/shared/api";
import { beforeEach, expect, it, vi } from "vitest";
import { OrderStatus } from "../model/types";
import { fetchOrders } from "./fetch-orders";

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo");
});

it("デモモードでは固定ゲスト本人の進行中注文だけを返す", async () => {
  const orders = await fetchOrders([OrderStatus.Pending, OrderStatus.Ready]);

  expect(orders).toHaveLength(2);
  expect(orders.map((order) => order.id)).toEqual(
    demoGuestOrders
      .filter(
        (order) =>
          order.status === OrderStatus.Pending ||
          order.status === OrderStatus.Ready,
      )
      .map((order) => order.id),
  );
});
