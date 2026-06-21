import { NextResponse, type NextRequest } from "next/server";

/**
 * Admin gate. When ADMIN_ACCESS_TOKEN is set, /admin routes require a matching
 * `rudys_admin` cookie. The gate FAILS CLOSED in production: if no token is
 * configured in a production deployment, admin is locked entirely (login can
 * never succeed because the login action also requires the token to be set),
 * so admin is never accidentally public. Only in non-production (local dev) is
 * admin left open when no token is set, so the OS is explorable.
 *
 * This is a pragmatic shared-secret gate. For production multi-user staff
 * access, replace with Supabase Auth + role checks.
 */
export function middleware(req: NextRequest) {
  const token = process.env.ADMIN_ACCESS_TOKEN;

  // Dev convenience: open admin only when not in production and no token set.
  if (!token) {
    if (process.env.NODE_ENV !== "production") return NextResponse.next();
    // Production with no token configured → fail closed.
    const url = req.nextUrl.clone();
    url.pathname = "/admin-login";
    url.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  const cookie = req.cookies.get("rudys_admin")?.value;
  if (cookie === token) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/admin-login";
  url.searchParams.set("next", req.nextUrl.pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*"],
};
