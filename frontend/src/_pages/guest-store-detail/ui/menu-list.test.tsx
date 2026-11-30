import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, expect, it, vi } from "vitest";
import { MenuList } from "./menu-list";

const mocks = vi.hoisted(() => ({
  useSuspenseQuery: vi.fn(),
}));

vi.mock("@tanstack/react-query", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-query")>()),
  useSuspenseQuery: mocks.useSuspenseQuery,
}));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <span aria-label={alt} />,
}));

beforeEach(() => {
  mocks.useSuspenseQuery.mockReturnValue({
    data: [
      {
        id: "menu-1",
        storeId: "store-1",
        name: "パンケーキ",
        description: "ふわふわのパンケーキです。",
        unitPrice: 500,
        imageUrl: "/menu.jpg",
        soldOut: false,
        updatedAt: new Date("2026-10-24T10:00:00+09:00"),
        createdAt: new Date("2026-10-24T10:00:00+09:00"),
      },
    ],
  });
});

it("モバイルオーダー可能な店舗ではメニュー詳細へのリンクを表示する", () => {
  const markup = renderToStaticMarkup(
    <MenuList storeId="store-1" orderEnabled />,
  );

  expect(markup).toContain("<a");
  expect(markup).toContain("/stores/store-1/menus/menu-1");
});

it("モバイルオーダー不可の店舗ではメニュー詳細へのリンクを無効にする", () => {
  const markup = renderToStaticMarkup(
    <MenuList storeId="store-1" orderEnabled={false} />,
  );

  expect(markup).not.toContain("<a");
  expect(markup).toContain('aria-disabled="true"');
});
