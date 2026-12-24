import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { oldHost, siteUrl } from "@/lib/site";

/** One address for each page, so search engines do not see two copies. */
export function proxy(request: NextRequest) {
  if (request.headers.get("host") !== oldHost || siteUrl.endsWith(oldHost)) return NextResponse.next();
  return NextResponse.redirect(new URL(`${request.nextUrl.pathname}${request.nextUrl.search}`, siteUrl), 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
