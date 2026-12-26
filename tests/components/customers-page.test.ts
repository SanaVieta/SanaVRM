import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import CustomersPage from "@/app/(crm)/customers/page";

vi.mock("@/lib/crm-api", () => ({
  useCollection: () => ({
    rows: [
      {
        id: "c1",
        shopifyCustomerId: "1",
        firstName: "Jordan",
        lastName: "Rivera",
        email: null,
        phone: null,
        tags: null,
        lifetimeValue: null,
        createdAt: "2026-03-14T12:00:00Z",
      },
    ],
    loading: false,
    error: "",
    refresh: () => {},
  }),
}));

describe("CustomersPage", () => {
  it("links each customer name to its detail page", () => {
    const html = renderToStaticMarkup(createElement(CustomersPage));

    expect(html).toMatch(
      /<a[^>]*href="\/customers\/c1"[^>]*><span[^>]*>Jordan Rivera<\/span><\/a>/,
    );
  });
});
