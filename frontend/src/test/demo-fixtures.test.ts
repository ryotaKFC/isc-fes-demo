import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { Account, AccountRole } from "@/entities/account";
import { Allergen } from "@/entities/allergen";
import { Cart } from "@/entities/cart";
import { Menu } from "@/entities/menu";
import { Order, OrderStatus } from "@/entities/order";
import { Room } from "@/entities/room";
import { Store, StoreReviewStatus } from "@/entities/store";
import { StoreMember, StoreMemberRole } from "@/entities/store-member";
import { Topping } from "@/entities/topping";
import { StoreApplication } from "@/_pages/store-applications/model/types";
import {
  demoAccount,
  demoAllergens,
  demoCarts,
  demoGuestOrders,
  demoMenus,
  demoMenuToppings,
  demoOrders,
  demoRooms,
  demoStoreApplications,
  demoStoreMembers,
  demoStoreRanking,
  demoStores,
  demoToppings,
} from "@/shared/api";
import { v } from "@/shared/lib/valibot";

describe("デモ用fixture", () => {
  it("既存のschemaでparseでき、日時がDateに変換される", () => {
    expect(v.parse(Account, demoAccount).role).toBe(AccountRole.Admin);
    v.parse(v.array(Allergen), demoAllergens);
    v.parse(v.array(Store), demoStores);
    v.parse(v.array(Room), demoRooms);
    v.parse(v.array(Cart), demoCarts);
    v.parse(v.array(Store), demoStoreRanking);
    expect(
      v
        .parse(v.array(Menu), demoMenus)
        .every(
          (menu) =>
            menu.createdAt instanceof Date && menu.updatedAt instanceof Date,
        ),
    ).toBe(true);
    expect(
      v
        .parse(v.array(Topping), demoToppings)
        .every(
          (topping) =>
            topping.createdAt instanceof Date &&
            topping.updatedAt instanceof Date,
        ),
    ).toBe(true);
    expect(
      v
        .parse(v.array(StoreMember), demoStoreMembers)
        .every((member) => member.joinedAt instanceof Date),
    ).toBe(true);
    expect(
      v
        .parse(v.array(StoreApplication), demoStoreApplications)
        .every((application) => application.submittedAt instanceof Date),
    ).toBe(true);
    expect(
      v
        .parse(v.array(Order), demoOrders)
        .every((order) => order.createdAt instanceof Date),
    ).toBe(true);
  });

  it("各レコードのIDが重複せず、教室・店舗・アレルゲンの参照先が存在する", () => {
    for (const records of [
      demoStores,
      demoMenus,
      demoToppings,
      demoOrders,
      demoAllergens,
    ]) {
      expect(new Set(records.map((record) => record.id)).size).toBe(
        records.length,
      );
    }

    for (const store of demoStores) {
      expect(demoRooms).toContain(store.room);
      expect(demoMenus.some((menu) => menu.storeId === store.id)).toBe(true);
      for (const allergen of store.allergens) {
        expect(demoAllergens).toContainEqual(allergen);
      }
    }
    expect(new Set(demoRooms).size).toBe(demoRooms.length);

    for (const record of [
      ...demoMenus,
      ...demoToppings,
      ...demoCarts,
      ...demoStoreMembers,
    ]) {
      expect(demoStores.some((store) => store.id === record.storeId)).toBe(
        true,
      );
    }

    for (const [menuId, toppings] of Object.entries(demoMenuToppings)) {
      const menu = demoMenus.find((menu) => menu.id === menuId);
      expect(menu).toBeDefined();
      for (const topping of toppings) {
        expect(demoToppings).toContainEqual(topping);
        expect(topping.storeId).toBe(menu?.storeId);
      }
    }
  });

  it("ローカルの画像がすべて存在する", () => {
    const imageUrls = [
      demoAccount.pictureUrl,
      ...demoStores.map((store) => store.imageUrl),
      ...demoMenus.map((menu) => menu.imageUrl),
      ...demoStoreMembers.map((member) => member.pictureUrl),
      ...demoCarts.flatMap((cart) => cart.items.map((item) => item.imageUrl)),
    ];

    for (const imageUrl of imageUrls) {
      if (imageUrl === null) continue;
      expect(imageUrl.startsWith("/")).toBe(true);
      const path = fileURLToPath(
        new URL(`../../public${imageUrl}`, import.meta.url),
      );
      expect(existsSync(path), imageUrl).toBe(true);
    }
  });

  it("承認済み店舗のランキングと審査待ち申請、固定Adminの所属が整合する", () => {
    expect(demoStoreRanking.map((store) => store.place)).toEqual([1, 2, 3]);
    for (const { place: _place, ...store } of demoStoreRanking) {
      expect(store.reviewStatus).toBe(StoreReviewStatus.Approved);
      expect(demoStores).toContainEqual(store);
    }

    expect(demoStoreApplications.length).toBeGreaterThan(0);
    for (const {
      submittedAt: _submittedAt,
      ...store
    } of demoStoreApplications) {
      expect(store.reviewStatus).toBe(StoreReviewStatus.Pending);
      expect(demoStores).not.toContainEqual(store);
    }

    for (const store of demoStores) {
      expect(demoStoreMembers).toContainEqual({
        storeId: store.id,
        accountId: demoAccount.id,
        role: StoreMemberRole.Manager,
        joinedAt: expect.any(String),
        displayName: demoAccount.displayName,
        pictureUrl: demoAccount.pictureUrl,
      });
    }
  });

  it("カートの商品・トッピング・数量・合計金額が整合する", () => {
    expect(demoCarts.some((cart) => cart.items.length > 0)).toBe(true);
    for (const cart of demoCarts) {
      expect(cart.items.length).toBeLessThanOrEqual(3);
      for (const item of cart.items) {
        const menu = demoMenus.find((menu) => menu.id === item.menuId);
        expect(menu).toMatchObject({
          storeId: cart.storeId,
          name: item.name,
          unitPrice: item.unitPrice,
          imageUrl: item.imageUrl,
          soldOut: !item.available,
        });
        expect(item.quantity).toBeGreaterThanOrEqual(1);
        expect(item.quantity).toBeLessThanOrEqual(10);
        for (const topping of item.toppings) {
          expect(topping.cartItemId).toBe(item.id);
          expect(demoMenuToppings[item.menuId]).toContainEqual(
            expect.objectContaining({
              id: topping.toppingId,
              name: topping.name,
              unitPrice: topping.unitPrice,
              soldOut: !topping.available,
            }),
          );
        }
      }
      expect(cart.totalAmount).toBe(
        cart.items.reduce(
          (total, item) =>
            total +
            (item.unitPrice +
              item.toppings.reduce(
                (sum, topping) => sum + topping.unitPrice,
                0,
              )) *
              item.quantity,
          0,
        ),
      );
    }
  });

  it("全ステータスの注文があり、明細・金額・日時が整合する", () => {
    expect(new Set(demoOrders.map((order) => order.status))).toEqual(
      new Set(Object.values(OrderStatus)),
    );
    for (const store of demoStores) {
      const storeOrders = demoOrders.filter(
        (order) => order.storeId === store.id,
      );
      expect(
        storeOrders.some((order) => order.status === OrderStatus.Pending),
      ).toBe(true);
      expect(
        storeOrders.some((order) => order.status === OrderStatus.Ready),
      ).toBe(true);
    }

    for (const order of demoOrders) {
      expect(demoStores).toContainEqual(
        expect.objectContaining({
          id: order.storeId,
          name: order.storeName,
          room: order.roomName,
          reviewStatus: StoreReviewStatus.Approved,
        }),
      );
      for (const item of order.items) {
        expect(demoMenus).toContainEqual(
          expect.objectContaining({
            id: item.menuId,
            storeId: order.storeId,
            name: item.menuName,
            unitPrice: item.unitPrice,
          }),
        );
        for (const topping of item.toppings) {
          expect(demoMenuToppings[item.menuId]).toContainEqual(
            expect.objectContaining({
              id: topping.toppingId,
              name: topping.toppingName,
              unitPrice: topping.unitPrice,
            }),
          );
        }
      }
      expect(order.totalAmount).toBe(
        order.items.reduce(
          (total, item) =>
            total +
            (item.unitPrice +
              item.toppings.reduce(
                (sum, topping) => sum + topping.unitPrice,
                0,
              )) *
              item.quantity,
          0,
        ),
      );
    }

    const pendingOrder = demoOrders.find(
      (order) => order.status === OrderStatus.Pending,
    )!;
    expect(pendingOrder).toMatchObject({ version: 1, readyAt: null });
    expect(pendingOrder.updatedAt).toBe(pendingOrder.createdAt);
    expect(pendingOrder.completedAt).toBeNull();
    expect(pendingOrder.cancelledAt).toBeNull();

    const readyOrder = demoOrders.find(
      (order) => order.status === OrderStatus.Ready,
    )!;
    expect(readyOrder).toMatchObject({ version: 2 });
    expect(readyOrder.readyAt).toBe(readyOrder.updatedAt);
    expect(Date.parse(readyOrder.readyAt!)).toBeGreaterThan(
      Date.parse(readyOrder.createdAt),
    );
    expect(readyOrder.completedAt).toBeNull();
    expect(readyOrder.cancelledAt).toBeNull();

    const completedOrder = demoOrders.find(
      (order) => order.status === OrderStatus.Completed,
    )!;
    expect(completedOrder).toMatchObject({ version: 3, cancelledAt: null });
    expect(completedOrder.completedAt).toBe(completedOrder.updatedAt);
    expect(Date.parse(completedOrder.completedAt!)).toBeGreaterThan(
      Date.parse(completedOrder.readyAt!),
    );

    const cancelledOrder = demoOrders.find(
      (order) => order.status === OrderStatus.Cancelled,
    )!;
    expect(cancelledOrder).toMatchObject({
      version: 2,
      readyAt: null,
      completedAt: null,
    });
    expect(cancelledOrder.cancelledAt).toBe(cancelledOrder.updatedAt);
    expect(Date.parse(cancelledOrder.cancelledAt!)).toBeGreaterThan(
      Date.parse(cancelledOrder.createdAt),
    );
  });

  it("固定ゲストのホームには進行中の注文が2件だけ表示される", () => {
    expect(demoGuestOrders).toHaveLength(4);
    expect(
      demoGuestOrders.filter(
        (order) =>
          order.status === OrderStatus.Pending ||
          order.status === OrderStatus.Ready,
      ),
    ).toHaveLength(2);
    expect(demoGuestOrders.every((order) => demoOrders.includes(order))).toBe(
      true,
    );
  });
});
