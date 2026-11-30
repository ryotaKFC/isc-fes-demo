import { createApiClient, getDemoCart } from "@/shared/api";
import { cartKey, getStatusMessage, isDemoMode } from "@/shared/config";
import { v } from "@/shared/lib/valibot";
import { QueryClient, queryOptions } from "@tanstack/react-query";
import { Cart } from "../model/types";

type FetchCartParams = {
  storeId: string;
};

export async function fetchCart({ storeId }: FetchCartParams): Promise<Cart> {
  if (isDemoMode()) {
    return v.parse(Cart, getDemoCart(storeId));
  }

  const client = await createApiClient();
  const { data, error, response } = await client.GET(
    "/stores/{store_id}/carts",
    {
      params: {
        path: {
          store_id: storeId,
        },
      },
    },
  );

  if (error) {
    throw new Error(getStatusMessage(response.status));
  }

  return v.parse(Cart, data);
}

export function fetchCartQueryOptions(storeId: string) {
  return queryOptions({
    queryKey: cartKey(storeId),
    queryFn: () => fetchCart({ storeId }),
    staleTime: isDemoMode() ? Infinity : 0,
  });
}

export async function prefetchCartQuery(
  queryClient: QueryClient,
  storeId: string,
) {
  const options = fetchCartQueryOptions(storeId);
  await queryClient.prefetchQuery(options);

  if (!isDemoMode()) {
    return;
  }

  const cart = queryClient.getQueryData<Cart>(options.queryKey);
  if (cart === undefined) {
    return;
  }

  // 固定fixtureを、mutation後の新しいブラウザキャッシュより古い初期値としてhydrateする。
  queryClient.setQueryData(options.queryKey, cart, { updatedAt: 0 });
}
