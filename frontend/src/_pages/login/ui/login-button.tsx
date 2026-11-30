"use client";

import { googleLoginUrl, isDemoMode } from "@/shared/config";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { DotText } from "@/shared/ui/dot-text";
import { LinkButton } from "@/shared/ui/link-button";
import { getDemoLoginUrl } from "../lib/get-demo-login-url";

type LoginButtonProps = {
  redirectTo?: string;
};

export function LoginButton({ redirectTo }: LoginButtonProps) {
  const href = isDemoMode()
    ? getDemoLoginUrl(redirectTo)
    : googleLoginUrl(redirectTo);

  return (
    <LinkButton
      href={href}
      className={cn(buttonVariants({ size: "lg" }), "h-16 px-8 text-2xl")}
    >
      <DotText>ログイン</DotText>
    </LinkButton>
  );
}
