import { createApiClient, demoAccount } from "@/shared/api";
import {
  currentAccountKey,
  getStatusMessage,
  isDemoMode,
  ACCOUNT_SESSION_COOKIE_NAME,
  HTTP_STATUS,
} from "@/shared/config";
import { v } from "@/shared/lib/valibot";
import { Account } from "../model/types";
import { queryOptions } from "@tanstack/react-query";

type FetchCurrentAccountResult = Promise<Account | null>;

/**
 * 現在のアカウント情報を取得するAPI
 * デモモードでは固定Adminを返す
 * 未ログインであればnullを返す
 * SSRからの呼び出し && セッションクッキーがなければAPIを叩く前にnullを返す
 * @returns
 */
export async function fetchCurrentAccount(): FetchCurrentAccountResult {
  if (isDemoMode()) {
    return v.parse(Account, demoAccount);
  }

  // Session Cookieがそもそもなければ、APIを叩く前に未ログインと判定する
  const isServer = typeof window === "undefined";
  if (isServer) {
    const { cookies } = await import("next/headers");
    const session = (await cookies()).get(ACCOUNT_SESSION_COOKIE_NAME);
    if (!session) return null;
  }

  const client = await createApiClient();
  const { data, error, response } = await client.GET("/me");

  if (error) {
    if (response.status === HTTP_STATUS.UNAUTHORIZED.code) return null;
    throw new Error(getStatusMessage(response.status));
  }

  return v.parse(Account, data);
}

export function currentAccountQueryOptions() {
  return queryOptions({
    queryKey: currentAccountKey(),
    queryFn: fetchCurrentAccount,
    staleTime: Infinity,
  });
}
