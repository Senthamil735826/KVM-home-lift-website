import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const session = request.cookies.get(
    "kvm_admin_session"
  );

  const hasSession = Boolean(
    session?.value
  );

  /*
   * =========================================================
   * ADMIN LOGIN PAGE
   * =========================================================
   *
   * If the admin is already logged in,
   * don't allow them to return to login.
   */

  if (pathname === "/admin/login") {
    if (hasSession) {
      return NextResponse.redirect(
        new URL(
          "/admin/dashboard",
          request.url
        )
      );
    }

    return NextResponse.next();
  }

  /*
   * =========================================================
   * PROTECT ADMIN PAGES
   * =========================================================
   *
   * Every /admin/* page requires a session.
   */

  if (pathname.startsWith("/admin/")) {
    if (!hasSession) {
      return NextResponse.redirect(
        new URL(
          "/admin/login",
          request.url
        )
      );
    }
  }

  /*
   * =========================================================
   * ALLOW REQUEST
   * =========================================================
   */

  return NextResponse.next();
}

/*
 * ===========================================================
 * PROXY MATCHER
 * ===========================================================
 *
 * Only run proxy on admin pages.
 */

export const config = {
  matcher: ["/admin/:path*"],
};