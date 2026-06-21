import { NextResponse, type NextRequest } from "next/server";

/**
 * Admin gate. When ADMIN_ACCESS_TOKEN is set, /admin routes require a matching
 * `rudys_admin` cookie; otherwise visitors are redirected to the login page.
 * When the token is unset (local dev), admin is open so the OS is explorable.
 *
 * This is a pragmatic shared-secret gate. For production multi-user staff
 * access, replace with Supabase Auth + role checks.
 */
export function middleware(req: NextRequest) {
  const token = process.env.ADMIN_ACCESS_TOKEN;
  if (!token) return NextResponse.next();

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
