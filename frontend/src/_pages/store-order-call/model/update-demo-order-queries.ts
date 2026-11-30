import { Order, OrderStatus } from "@/entities/order";
import { orderDetailKeys, storeOrdersKey } from "@/shared/config";
import { QueryClient } from "@tanstack/react-query";

type UpdateDemoOrderQueriesParams = {
  previousStatus: OrderStatus;
  queryClient: QueryClient;
  updatedOrder: Order;
};

export async function updateDemoOrderQueries({
  previousStatus,
  queryClient,
  updatedOrder,
}: UpdateDemoOrderQueriesParams) {
  const previousStatusKey = storeOrdersKey(updatedOrder.storeId, [
    previousStatus,
  ]);
  const updatedStatusKey = storeOrdersKey(updatedOrder.storeId, [
    updatedOrder.status,
  ]);

  await Promise.all([
    queryClient.cancelQueries({ queryKey: previousStatusKey, exact: true }),
    queryClient.cancelQueries({ queryKey: updatedStatusKey, exact: true }),
  ]);

  queryClient.setQueryData<Order[]>(previousStatusKey, (orders = []) =>
    orders.filter((order) => order.id !== updatedOrder.id),
  );
  queryClient.setQueryData<Order[]>(updatedStatusKey, (orders = []) => [
    ...orders.filter((order) => order.id !== updatedOrder.id),
    updatedOrder,
  ]);
  queryClient.setQueryData(
    orderDetailKeys.detail(updatedOrder.id),
    updatedOrder,
  );
}
