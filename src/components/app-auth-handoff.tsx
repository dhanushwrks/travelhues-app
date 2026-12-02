"use client";

import { useEffect } from "react";

const appCallback = "io.supabase.travelhues://login-callback/";

/** Google sign-in from the phone is only allowed to return to this website.
 *  Hand the token straight back to the app before the page settles. */
export function AppAuthHandoff() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.includes("access_token=")) return;
    window.location.replace(`${appCallback}${hash}`);
  }, []);
  return null;
}
