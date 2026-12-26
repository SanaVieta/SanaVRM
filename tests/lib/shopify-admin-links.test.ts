import { afterEach, describe, expect, it, vi } from "vitest";
import {
  crmCustomerDetailHref,
  shopifyAdminCustomerUrl,
} from "@/lib/shopify-admin-links";

describe("shopifyAdminCustomerUrl", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("builds an admin URL from the shop domain", () => {
    vi.stubEnv(
      "NEXT_PUBLIC_SHOPIFY_SHOP_DOMAIN",
      "sanavietatest.myshopify.com",
    );
    expect(shopifyAdminCustomerUrl("12345")).toBe(
      "https://admin.shopify.com/store/sanavietatest/customers/12345",
    );
  });

  it("returns null when the shop domain env is missing", () => {
    expect(shopifyAdminCustomerUrl("12345")).toBeNull();
  });
});

describe("crmCustomerDetailHref", () => {
  it("points at the CRM customer detail route", () => {
    expect(crmCustomerDetailHref("abc")).toBe("/customers/abc");
  });
});
