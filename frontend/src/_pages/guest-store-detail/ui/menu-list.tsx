"use client";

import { formatYen } from "@/shared/lib/formatYen";
import { Menu, storeMenusQueryOptions } from "@/entities/menu";
import { guestMenuDetailUrl, MENU_IMAGE_ASPECT } from "@/shared/config";
import { AspectRatioImage } from "@/shared/ui/aspect-ratio-image";
import { Card } from "@/shared/ui/card";
import { HeadingCard } from "@/shared/ui/heading-card";
import { useSuspenseQuery } from "@tanstack/react-query";
import Image from "next/image";
import { SoldOutLabel } from "@/shared/ui";
import { AppLink } from "@/shared/ui/app-link";

type MenuListProps = {
  storeId: string;
  orderEnabled: boolean;
};

export function MenuList({ storeId, orderEnabled }: MenuListProps) {
  const { data: menus } = useSuspenseQuery(storeMenusQueryOptions(storeId));

  if (menus.length === 0) {
    return;
  }

  return (
    <section className="space-y-8 px-6 py-8">
      <HeadingCard className="px-14 py-2">メニュー</HeadingCard>

      {/* NOTE: カードを2列表示には画面幅428px必要で、ほとんどのスマホだと1列になってしまうかもなので、メニューカードを可変にして最小2列を維持 */}
      <div className="grid grid-cols-[repeat(2,minmax(0,11.375rem))] justify-center gap-4 md:grid-cols-[repeat(auto-fit,11.375rem)]">
        {menus.map((menu) => (
          <MenuCard
            key={menu.id}
            storeId={storeId}
            menu={menu}
            orderEnabled={orderEnabled}
          />
        ))}
      </div>
    </section>
  );
}

type MenuCardProps = {
  storeId: string;
  menu: Menu;
  orderEnabled: boolean;
};

function MenuCard({ menu, storeId, orderEnabled }: MenuCardProps) {
  return (
    <div className="relative">
      <AppLink
        href={guestMenuDetailUrl(storeId, menu.id)}
        key={menu.id}
        disabled={menu.soldOut || !orderEnabled}
      >
        <Card className="shadow-primary border-foreground space-y-2 rounded-sm border px-4 py-6 shadow-[4px_4px_0]">
          <AspectRatioImage
            ratio={MENU_IMAGE_ASPECT}
            alt={`${menu.name}の画像`}
            src={menu.imageUrl}
            className="max-w-38.5"
            sizes="150px"
          />
          <div className="text-left">
            <p className="line-clamp-2 h-[2lh] font-bold">{menu.name}</p>
            <p>{formatYen(menu.unitPrice)}</p>
          </div>
        </Card>
      </AppLink>

      {menu.soldOut && (
        <div className="bg-soldout-overlay pointer-events-none absolute inset-0 px-4 py-18">
          <Image src={SoldOutLabel} alt="売り切れ" draggable={false} />
        </div>
      )}
    </div>
  );
}
