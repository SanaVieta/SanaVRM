"use server";

/**
 * Server actions for Supabase Auth (Google OAuth + session guards).
 *
 * Sessions live in HTTP-only cookies via `@supabase/ssr` ({@link createSupabaseServerClient}).
 * Google client id/secret are configured on the Supabase project, not in this app.
 *
 * @see docs/decisions/2026-11-11-user-authentication.md
 */

import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { signOnPath } from "@/lib/auth-routes";
import {
  createSupabaseServerClient,
  getSiteOrigin,
} from "@/lib/supabase/server";

/**
 * Starts the Google OAuth flow (PKCE). Supabase stores the verifier in cookies, then the
 * browser is sent to Google. After consent, Supabase redirects to `/auth/callback` with a
 * one-time `code` that {@link ../auth/callback/route} exchanges for a JWT session.
 *
 * Optional `GOOGLE_WORKSPACE_HD` sets Google's `hd` param (account picker hint only; enforce
 * domain with a Supabase Before User Created hook).
 */
export async function handleGoogleSignOn() {
  const supabase = await createSupabaseServerClient();
  const origin = await getSiteOrigin();
  const workspaceDomain = process.env.GOOGLE_WORKSPACE_HD;

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback`,
      ...(workspaceDomain ? { queryParams: { hd: workspaceDomain } } : {}),
    },
  });

  if (error || !data.url) {
    redirect(`${signOnPath}?error=auth`);
  }

  redirect(data.url);
}

/**
 * Signs out the user from the Supabase auth server.
 */
export async function handleSignOut() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("signOut failed", error.message);
  }

  redirect(signOnPath);
}
/**
 * CRM route guard: calls Auth to validate the access token (not {@code getSession}, which only
 * reads cookies and can be stale). On failure, redirects to {@link signOnPath} and never returns.
 * CRM pages and `/api/*` are gated in `src/middleware.ts`; use this in server code that must assert
 * a user when middleware does not run.
 *
 * @returns The signed-in user when the session is valid.
 */
export async function verifySession(): Promise<User> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect(signOnPath);
  }

  return user;
}
