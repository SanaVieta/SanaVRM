import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  signInWithOAuthMock,
  getUserMock,
  createSupabaseServerClientMock,
  getSiteOriginMock,
} = vi.hoisted(() => ({
  signInWithOAuthMock: vi.fn(),
  getUserMock: vi.fn(),
  createSupabaseServerClientMock: vi.fn(),
  getSiteOriginMock: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: createSupabaseServerClientMock,
  getSiteOrigin: getSiteOriginMock,
}));

const redirectMock = vi.hoisted(() =>
  vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
);

vi.mock("next/navigation", () => ({
  redirect: redirectMock,
}));

describe("handleGoogleSignOn", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllEnvs();
    createSupabaseServerClientMock.mockResolvedValue({
      auth: { signInWithOAuth: signInWithOAuthMock, getUser: getUserMock },
    });
    getSiteOriginMock.mockResolvedValue("http://localhost:3000");
  });

  it("starts Google OAuth with callback redirect", async () => {
    signInWithOAuthMock.mockResolvedValue({
      data: { url: "https://accounts.google.com/o/oauth2/auth" },
      error: null,
    });

    const { handleGoogleSignOn } = await import("@/app/actions/auth");

    await expect(handleGoogleSignOn()).rejects.toThrow(
      "REDIRECT:https://accounts.google.com/o/oauth2/auth",
    );

    expect(signInWithOAuthMock).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/auth/callback",
      },
    });
  });

  it("passes hosted domain when GOOGLE_WORKSPACE_HD is set", async () => {
    vi.stubEnv("GOOGLE_WORKSPACE_HD", "sanavieta.com");
    signInWithOAuthMock.mockResolvedValue({
      data: { url: "https://accounts.google.com/o/oauth2/auth" },
      error: null,
    });

    const { handleGoogleSignOn } = await import("@/app/actions/auth");

    await expect(handleGoogleSignOn()).rejects.toThrow(/^REDIRECT:/);

    expect(signInWithOAuthMock).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/auth/callback",
        queryParams: { hd: "sanavieta.com" },
      },
    });
  });

  it("sends the user back to sign-on when OAuth start fails", async () => {
    signInWithOAuthMock.mockResolvedValue({
      data: { url: null },
      error: { message: "provider disabled" },
    });

    const { handleGoogleSignOn } = await import("@/app/actions/auth");

    await expect(handleGoogleSignOn()).rejects.toThrow(
      "REDIRECT:/sign-on?error=auth",
    );
  });
});

describe("verifySession", () => {
  const sampleUser = {
    id: "user-1",
    email: "staff@sanavieta.com",
    app_metadata: {},
    user_metadata: {},
    aud: "authenticated",
    created_at: "2026-01-01T00:00:00.000Z",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    createSupabaseServerClientMock.mockResolvedValue({
      auth: { signInWithOAuth: signInWithOAuthMock, getUser: getUserMock },
    });
  });

  it("returns the user when the session is valid", async () => {
    getUserMock.mockResolvedValue({ data: { user: sampleUser }, error: null });

    const { verifySession } = await import("@/app/actions/auth");
    await expect(verifySession()).resolves.toEqual(sampleUser);
    expect(redirectMock).not.toHaveBeenCalled();
  });

  it("redirects to sign-on when there is no user", async () => {
    getUserMock.mockResolvedValue({ data: { user: null }, error: null });

    const { verifySession } = await import("@/app/actions/auth");

    await expect(verifySession()).rejects.toThrow("REDIRECT:/sign-on");
  });

  it("redirects to sign-on when getUser reports an error", async () => {
    getUserMock.mockResolvedValue({
      data: { user: null },
      error: { message: "JWT expired" },
    });

    const { verifySession } = await import("@/app/actions/auth");

    await expect(verifySession()).rejects.toThrow("REDIRECT:/sign-on");
  });
});
