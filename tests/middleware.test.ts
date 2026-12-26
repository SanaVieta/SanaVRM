import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const getUserMock = vi.hoisted(() => vi.fn());
const getSupabaseResponseMock = vi.hoisted(() => vi.fn());

vi.mock("@/lib/supabase/middleware", () => ({
  createSupabaseMiddlewareClient: vi.fn(() => ({
    supabase: { auth: { getUser: getUserMock } },
    getSupabaseResponse: getSupabaseResponseMock,
  })),
}));

describe("middleware", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getSupabaseResponseMock.mockReturnValue(
      new Response(null, { status: 200 }),
    );
  });

  it("redirects unauthenticated CRM navigations to sign-on", async () => {
    getUserMock.mockResolvedValue({ data: { user: null }, error: null });
    const { middleware } = await import("@/middleware");

    const response = await middleware(
      new NextRequest("http://localhost/customers"),
    );

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/sign-on");
  });

  it("returns 401 JSON for unauthenticated API requests", async () => {
    getUserMock.mockResolvedValue({ data: { user: null }, error: null });
    const { middleware } = await import("@/middleware");

    const response = await middleware(
      new NextRequest("http://localhost/api/lead"),
    );

    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual({
      error: "Unauthorized",
    });
  });

  it("continues the request when a user session exists", async () => {
    getUserMock.mockResolvedValue({
      data: { user: { id: "user-1" } },
      error: null,
    });
    const continueResponse = new Response(null, { status: 200 });
    getSupabaseResponseMock.mockReturnValue(continueResponse);
    const { middleware } = await import("@/middleware");

    const response = await middleware(
      new NextRequest("http://localhost/orders"),
    );

    expect(response).toBe(continueResponse);
    expect(getSupabaseResponseMock).toHaveBeenCalled();
  });
});
