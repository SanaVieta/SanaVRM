import { ApiError } from "next/dist/server/api-utils";
import { getShopifyAdminEnv } from "@/lib/shopify/env";

const REQUEST_TIMEOUT_MS = 15_000;
const TOKEN_EXPIRY_MARGIN_MS = 60_000;

type GraphqlResponse<T> = { data?: T | null; errors?: unknown };

let cachedToken: {
  accessToken: string;
  expiresAt: number;
  scope: string;
} | null = null;

export function parseShopifyScopes(scope: string): Set<string> {
  return new Set(
    scope
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
  );
}

function assertShopifyScopes(grantedScope: string, required: string[]): void {
  const granted = parseShopifyScopes(grantedScope);
  const missing = required.filter((scope) => !granted.has(scope));
  if (!missing.length) return;
  throw new ApiError(
    503,
    `Shopify access token is missing scope(s): ${missing.join(", ")}. ` +
      "Release the app version (shopify app deploy), then in Shopify Admin open " +
      "Apps → your app → Review access → Update. Restart SanaVRM after approving.",
  );
}

function graphqlErrorMessages(errors: unknown): string {
  if (!Array.isArray(errors)) {
    return "unknown GraphQL error";
  }
  return errors
    .map((error) =>
      typeof error?.message === "string"
        ? error.message
        : "unknown GraphQL error",
    )
    .join("; ");
}

async function fetchAccessToken(signal: AbortSignal): Promise<string> {
  const { shopDomain, clientId, clientSecret } = getShopifyAdminEnv();
  if (
    cachedToken &&
    Date.now() < cachedToken.expiresAt - TOKEN_EXPIRY_MARGIN_MS
  ) {
    return cachedToken.accessToken;
  }
  const response = await fetch(
    `https://${shopDomain}/admin/oauth/access_token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: clientId,
        client_secret: clientSecret,
      }),
      signal,
    },
  );
  if (!response.ok) {
    console.error(`Shopify token request responded ${response.status}`);
    throw new ApiError(502, "Could not authenticate with Shopify");
  }
  const body = (await response.json()) as {
    access_token?: string;
    expires_in?: number;
    scope?: string;
  };
  if (!body.access_token || typeof body.expires_in !== "number") {
    throw new ApiError(502, "Shopify returned an invalid access token");
  }
  const scope = body.scope?.trim() ?? "";
  cachedToken = {
    accessToken: body.access_token,
    expiresAt: Date.now() + body.expires_in * 1000,
    scope,
  };
  return body.access_token;
}

export async function shopifyAdminGraphql<T>(
  query: string,
  variables: Record<string, unknown>,
  options?: { requiredScopes?: string[] },
): Promise<T> {
  const { shopDomain, apiVersion } = getShopifyAdminEnv();
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const accessToken = await fetchAccessToken(signal);
  if (options?.requiredScopes?.length && cachedToken?.scope) {
    assertShopifyScopes(cachedToken.scope, options.requiredScopes);
  }
  const response = await fetch(
    `https://${shopDomain}/admin/api/${apiVersion}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": accessToken,
      },
      body: JSON.stringify({ query, variables }),
      signal,
    },
  );
  if (response.status === 401) {
    cachedToken = null;
    throw new ApiError(502, "Shopify rejected the access token");
  }
  if (!response.ok) {
    console.error(`Shopify GraphQL responded ${response.status}`);
    throw new ApiError(502, "Shopify request failed");
  }
  const body = (await response.json()) as GraphqlResponse<T>;
  if (body.errors) {
    console.error("Shopify GraphQL errors", graphqlErrorMessages(body.errors));
    throw new ApiError(502, "Shopify returned a GraphQL error");
  }
  if (!body.data) {
    throw new ApiError(502, "Shopify returned an empty response");
  }
  return body.data;
}

/** Clears the in-memory token cache (tests only). */
export function clearShopifyTokenCacheForTests(): void {
  cachedToken = null;
}
