const siteFacts = new Set(["/about", "/contact", "/affiliate-disclosure", "/privacy", "/terms"]);

/** A creator's invite. Its address opens an account. */
const isJoinPath = (pathname: string) => /^\/join\/[^/]+$/.test(pathname);

/** Pages search engines may list. The app's own pages are the same empty shell to a visitor. */
export const isSearchPath = (pathname: string) => (isExplorePath(pathname, false) && !isJoinPath(pathname)) || siteFacts.has(pathname) || /^\/guides(\/|$)/.test(pathname) || pathname.includes("/opengraph-image");

/** Pages that show the public site, without the app's own navigation. */
export function isExplorePath(pathname: string, signedIn: boolean) {
  if (pathname === "/") return !signedIn;
  return pathname === "/partners" || isJoinPath(pathname) || /^\/(itineraries|places)(\/[^/]+)?$/.test(pathname) || /^\/itineraries\/[^/]+\/[^/]+$/.test(pathname) || /^\/creators\/[^/]+$/.test(pathname);
}
