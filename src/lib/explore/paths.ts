/** Pages that show the public site, without the app's own navigation. */
export function isExplorePath(pathname: string, signedIn: boolean) {
  if (pathname === "/") return !signedIn;
  return /^\/(itineraries|places)(\/[^/]+)?$/.test(pathname) || /^\/itineraries\/[^/]+\/[^/]+$/.test(pathname) || /^\/creators\/[^/]+$/.test(pathname);
}
