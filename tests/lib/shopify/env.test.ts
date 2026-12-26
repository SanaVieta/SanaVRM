import { ApiError } from "next/dist/server/api-utils";
import { afterEach, describe, expect, it } from "vitest";
import { getShopifyAdminEnv, SHOPIFY_ENV } from "@/lib/shopify/env";

const envKeys = Object.values(SHOPIFY_ENV).filter(
  (key) => key !== SHOPIFY_ENV.apiVersion,
);

afterEach(() => {
  for (const key of [...envKeys, SHOPIFY_ENV.apiVersion]) {
    delete process.env[key];
  }
});

describe("getShopifyAdminEnv", () => {
  it("reads and trims Shopify settings from process.env", () => {
    process.env[SHOPIFY_ENV.shopDomain] = "  sanavietatest.myshopify.com  ";
    process.env[SHOPIFY_ENV.clientId] = " client-id ";
    process.env[SHOPIFY_ENV.clientSecret] = " client-secret ";

    expect(getShopifyAdminEnv()).toEqual({
      shopDomain: "sanavietatest.myshopify.com",
      clientId: "client-id",
      clientSecret: "client-secret",
      apiVersion: "2026-01",
    });
  });

  it("strips a scheme from the shop domain", () => {
    process.env[SHOPIFY_ENV.shopDomain] =
      "https://sanavietatest.myshopify.com/";
    process.env[SHOPIFY_ENV.clientId] = "id";
    process.env[SHOPIFY_ENV.clientSecret] = "secret";

    expect(getShopifyAdminEnv().shopDomain).toBe("sanavietatest.myshopify.com");
  });

  it("uses SHOPIFY_ADMIN_API_VERSION when set", () => {
    process.env[SHOPIFY_ENV.shopDomain] = "store.myshopify.com";
    process.env[SHOPIFY_ENV.clientId] = "id";
    process.env[SHOPIFY_ENV.clientSecret] = "secret";
    process.env[SHOPIFY_ENV.apiVersion] = "2025-10";

    expect(getShopifyAdminEnv().apiVersion).toBe("2025-10");
  });

  it("throws when a required variable is missing", () => {
    process.env[SHOPIFY_ENV.shopDomain] = "store.myshopify.com";
    expect(() => getShopifyAdminEnv()).toThrow(ApiError);
    expect(() => getShopifyAdminEnv()).toThrow(/Missing SHOPIFY_CLIENT_ID/);
  });
});
