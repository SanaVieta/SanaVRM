"use server";

import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { signOnPath } from "@/lib/auth-routes";
import {
  createSupabaseServerClient,
  getSiteOrigin,
} from "@/lib/supabase/server";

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

/** Validates the Supabase session with the Auth server; redirects to sign-on when absent or invalid. */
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
