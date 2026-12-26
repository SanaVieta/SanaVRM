/** Admin customer URL using `NEXT_PUBLIC_SHOPIFY_SHOP_DOMAIN` (see `next.config.ts`). */
export function shopifyAdminCustomerUrl(
  shopifyCustomerId: string,
): string | null {
  const shopDomain = process.env.NEXT_PUBLIC_SHOPIFY_SHOP_DOMAIN?.trim();
  if (!shopDomain) return null;
  const storeHandle = shopDomain
    .replace(/^https?:\/\//i, "")
    .replace(/\.myshopify\.com$/i, "")
    .replace(/\/+$/, "");
  if (!storeHandle) return null;
  return `https://admin.shopify.com/store/${storeHandle}/customers/${shopifyCustomerId}`;
}

export function crmCustomerDetailHref(customerId: string): string {
  return `/customers/${customerId}`;
}
