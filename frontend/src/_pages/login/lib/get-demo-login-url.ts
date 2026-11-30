import { storeListUrl } from "@/shared/config";

export function getDemoLoginUrl(redirectTo?: string) {
  if (
    redirectTo !== undefined &&
    redirectTo.startsWith("/") &&
    !redirectTo.startsWith("//") &&
    !redirectTo.includes("\\")
  ) {
    return redirectTo;
  }

  return storeListUrl();
}
