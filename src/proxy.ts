import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { isExplorePath, isSearchPath } from "@/lib/explore/paths";
import { GUEST_SHORTS_COOKIE } from "@/lib/guest";
import { oldHost, siteUrl } from "@/lib/site";

const openExact = new Set([
  "/",
  "/search",
  "/hues",
  "/shorts",
  "/plans",
  "/trips",
  "/deals",
  "/login",
  "/login/user",
  "/login/tcc",
  "/login/admin",
  "/signup",
  "/join",
  "/privacy",
  "/terms",
  "/about",
  "/contact",
  "/affiliate-disclosure",
  "/guides",
]);

function isPublicPath(pathname: string) {
  if (openExact.has(pathname) || isExplorePath(pathname, false)) return true;
  // The picture chat apps show for a shared page.
  if (/^(\/(itineraries|places)(\/[^/]+){1,2})?\/opengraph-image/.test(pathname)) return true;
  if (pathname.startsWith("/join/")) return true;
  if (pathname.startsWith("/guides/")) return true;
  if (/^\/get\/(android|ios)$/.test(pathname)) return true;
  if (pathname.startsWith("/auth/")) return true;
  if (pathname.startsWith("/search/")) return true;
  if (/^\/stories\/[^/]+\/[^/]+$/.test(pathname)) return true;
  if (/^\/u\/[^/]+$/.test(pathname)) return true;
  if (/^\/deals(\/|$)/.test(pathname)) return true;
  return false;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/media") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get("th_access")?.value;
  const role = request.cookies.get("th_role")?.value;

  if (role === "admin") {
    if (pathname.startsWith("/admin") || pathname === "/login/admin") {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  if (pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login/admin", request.url));
    }
    return NextResponse.redirect(new URL(role === "tcc" ? "/storefront" : "/", request.url));
  }

  if (token) return NextResponse.next();

  // One address for each public page, so search engines do not see two copies.
  if (request.headers.get("host") === oldHost && !siteUrl.endsWith(oldHost) && isExplorePath(pathname, false)) {
    return NextResponse.redirect(new URL(`${pathname}${request.nextUrl.search}`, siteUrl), 308);
  }

  if (!isPublicPath(pathname)) {
    const login = new URL("/login/user", request.url);
    login.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
    return NextResponse.redirect(login);
  }

  const response = NextResponse.next();
  if (!isSearchPath(pathname)) response.headers.set("X-Robots-Tag", "noindex");
  if (pathname === "/hues") {
    response.cookies.set(GUEST_SHORTS_COOKIE, "1", {
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
