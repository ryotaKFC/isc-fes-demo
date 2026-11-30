import { Order, OrderStatus } from "@/entities/order";
import { buildDemoUpdatedOrder, demoOrders } from "@/shared/api";
import { orderDetailKeys, storeOrdersKey } from "@/shared/config";
import { v } from "@/shared/lib/valibot";
import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import { updateDemoOrderQueries } from "./update-demo-order-queries";

describe("updateDemoOrderQueries", () => {
  it("更新した注文を変更前の一覧から変更後の一覧へ移動する", async () => {
    const queryClient = new QueryClient();
    const order = v.parse(
      Order,
      demoOrders.find((candidate) => candidate.status === OrderStatus.Pending),
    );
    const updatedOrder = v.parse(
      Order,
      buildDemoUpdatedOrder(order.storeId, order.id, {
        status: OrderStatus.Ready,
        expectedVersion: order.version,
      }),
    );
    const pendingKey = storeOrdersKey(order.storeId, [OrderStatus.Pending]);
    const readyKey = storeOrdersKey(order.storeId, [OrderStatus.Ready]);

    queryClient.setQueryData(pendingKey, [order]);
    queryClient.setQueryData(readyKey, []);

    await updateDemoOrderQueries({
      previousStatus: OrderStatus.Pending,
      queryClient,
      updatedOrder,
    });

    expect(queryClient.getQueryData(pendingKey)).toEqual([]);
    expect(queryClient.getQueryData(readyKey)).toEqual([updatedOrder]);
    expect(queryClient.getQueryData(orderDetailKeys.detail(order.id))).toEqual(
      updatedOrder,
    );
  });

  it("移動先に同じ注文があっても重複させない", async () => {
    const queryClient = new QueryClient();
    const order = v.parse(
      Order,
      demoOrders.find((candidate) => candidate.status === OrderStatus.Ready),
    );
    const updatedOrder = v.parse(
      Order,
      buildDemoUpdatedOrder(order.storeId, order.id, {
        status: OrderStatus.Completed,
        expectedVersion: order.version,
      }),
    );
    const readyKey = storeOrdersKey(order.storeId, [OrderStatus.Ready]);
    const completedKey = storeOrdersKey(order.storeId, [OrderStatus.Completed]);

    queryClient.setQueryData(readyKey, [order]);
    queryClient.setQueryData(completedKey, [updatedOrder]);

    await updateDemoOrderQueries({
      previousStatus: OrderStatus.Ready,
      queryClient,
      updatedOrder,
    });

    expect(queryClient.getQueryData(readyKey)).toEqual([]);
    expect(queryClient.getQueryData(completedKey)).toEqual([updatedOrder]);
  });
});
