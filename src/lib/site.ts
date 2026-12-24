/** This site's address. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://travelhues.vercel.app").replace(/\/$/, "");

/** The web app's first address. Its public pages send visitors to `siteUrl`. */
export const oldHost = "travelhues.vercel.app";

/** The app's store pages, once it is there. Until then people ask for an invite. */
export const playStore = process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "";
export const appStore = process.env.NEXT_PUBLIC_APP_STORE_URL ?? "";

/** Same words as the app and the API (`disclosure` in travelhues-api). */
export const disclosure =
  "Travelhues may earn a commission when you book through partner links, at no extra cost to you.";
