import { createServerClient } from "@supabase/ssr";
import { cookies, headers } from "next/headers";
/**
 * Helper function that gets the URL and key for the Supabase environment.
 * @returns {Object} - The URL and key for the Supabase environment.
 * 
 */
function getSupabaseEnv() {
  const url = process.env.PROJECT_URL;
  const key = process.env.PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Missing PROJECT_URL or PUBLISHABLE_KEY");
  }
  return { url, key };
}
/**
 * Helper function that gets the site origin.
 * @returns {Promise<string>} - The site origin.
 * 
 */
export async function getSiteOrigin(): Promise<string> {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  const headerList = await headers();
  const host =
    headerList.get("x-forwarded-host") ?? headerList.get("host") ?? null;
  const proto = headerList.get("x-forwarded-proto") ?? "http";
  if (!host) {
    throw new Error("Could not determine site URL for OAuth redirect");
  }
  return `${proto}://${host}`;
}

/**
 * Creates the Supabase server client.
 * @returns {Promise<SupabaseClient>} - The Supabase server client.
 * 
 */
export async function createSupabaseServerClient() {
  const { url, key } = getSupabaseEnv();
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          cookieStore.set(name, value, options);
        }
      },
    },
  });
}
