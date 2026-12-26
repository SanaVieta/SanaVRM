import type { User } from "@supabase/supabase-js";

function readMetadataString(
  metadata: Record<string, unknown>,
  keys: string[],
): string | undefined {
  for (const key of keys) {
    const value = metadata[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return undefined;
}

/** Display fields for the CRM shell from a Supabase Google OAuth user. */
export function getAuthUserDisplay(user: User) {
  const meta =
    user.user_metadata && typeof user.user_metadata === "object"
      ? (user.user_metadata as Record<string, unknown>)
      : {};

  const displayName =
    readMetadataString(meta, ["full_name", "name"]) ??
    user.email?.split("@")[0] ??
    "User";

  const avatarUrl = readMetadataString(meta, ["avatar_url", "picture"]) ?? null;

  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  return { displayName, avatarUrl, initials };
}

export type AuthUserDisplay = ReturnType<typeof getAuthUserDisplay>;
