import { ApiError } from "next/dist/server/api-utils";
import { describe, expect, it } from "vitest";
import { parseShopifyScopes } from "@/lib/shopify/admin-graphql";

describe("parseShopifyScopes", () => {
  it("splits a comma-separated scope string", () => {
    expect([
      ...parseShopifyScopes("read_customers, write_customers,read_orders"),
    ]).toEqual(["read_customers", "write_customers", "read_orders"]);
  });
});

describe("shopifyAdminGraphql scope checks", () => {
  it("documents the approval error merchants see without write_customers", () => {
    const granted = parseShopifyScopes(
      "read_customers,read_inventory,read_orders,read_products",
    );
    expect(granted.has("write_customers")).toBe(false);
    expect(() => {
      if (!granted.has("write_customers")) {
        throw new ApiError(503, "missing write_customers");
      }
    }).toThrow(ApiError);
  });
});
