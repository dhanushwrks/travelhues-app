import { NextResponse, type NextRequest } from "next/server";

import { appStore, playStore } from "@/lib/site";

/** The QR codes in emails and on the partner page point here, so they stay right when the store pages open. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const store = platform === "android" ? playStore : platform === "ios" ? appStore : "";
  return NextResponse.redirect(store || new URL("/partners#app", request.url), 307);
}
