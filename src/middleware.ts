import { type NextRequest, NextResponse } from "next/server";
import { signOnPath } from "@/lib/auth-routes";
import { createSupabaseMiddlewareClient } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const { supabase, getSupabaseResponse } =
    createSupabaseMiddlewareClient(request);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    if (request.nextUrl.pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL(signOnPath, request.url));
  }

  return getSupabaseResponse();
}

export const config = {
  matcher: [
    "/",
    "/customers/:path*",
    "/orders/:path*",
    "/products/:path*",
    "/leads/:path*",
    "/api/:path*",
  ],
};
