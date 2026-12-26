import { ApiError } from "next/dist/server/api-utils";

/** Names of server env vars (see repo `.env.example`). */
export const SHOPIFY_ENV = {
  shopDomain: "SHOPIFY_SHOP_DOMAIN",
  clientId: "SHOPIFY_CLIENT_ID",
  clientSecret: "SHOPIFY_CLIENT_SECRET",
  apiVersion: "SHOPIFY_ADMIN_API_VERSION",
} as const;

export type ShopifyAdminEnv = {
  shopDomain: string;
  clientId: string;
  clientSecret: string;
  apiVersion: string;
};

const DEFAULT_API_VERSION = "2026-01";

function readRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new ApiError(503, `Missing ${name}`);
  }
  return value;
}

function normalizeShopDomain(raw: string): string {
  return raw.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

export function getShopifyAdminEnv(): ShopifyAdminEnv {
  const shopDomain = normalizeShopDomain(
    readRequiredEnv(SHOPIFY_ENV.shopDomain),
  );
  const clientId = readRequiredEnv(SHOPIFY_ENV.clientId);
  const clientSecret = readRequiredEnv(SHOPIFY_ENV.clientSecret);
  const apiVersion =
    process.env[SHOPIFY_ENV.apiVersion]?.trim() || DEFAULT_API_VERSION;

  return { shopDomain, clientId, clientSecret, apiVersion };
}
