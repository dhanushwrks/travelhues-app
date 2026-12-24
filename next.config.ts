import type { NextConfig } from "next";

/** Pages of the first web app. The phone app has these now. */
const oldPages = ["account", "admin", "auth", "deals", "destinations", "glimpse", "guides", "hues", "login", "plans", "search", "shorts", "signup", "storefront", "studio", "trips"];

const home = "https://travelhues.in";

const nextConfig: NextConfig = {
  // Titles, canonical links and "noindex" belong in <head>. Without this, Next streams them into the body.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      ...oldPages.map((page) => ({ source: `/${page}/:path*`, destination: "/", permanent: false })),
      { source: "/creators", destination: "/", permanent: false },
      ...["about", "contact", "privacy", "terms"].map((page) => ({ source: `/${page}`, destination: `${home}/${page}`, permanent: true })),
      { source: "/affiliate-disclosure", destination: `${home}/about#partner-links`, permanent: true },
    ];
  },
  async rewrites() {
    // Links the phone app and the API send out: trip invites, creators' pages and stories. A creator's invite, /join/…, has its own page here.
    return [{ source: "/join", destination: "/open/join" }, ...["trip-invite", "u", "stories"].map((page) => ({ source: `/${page}/:path*`, destination: `/open/${page}/:path*` }))];
  },
  async headers() {
    return [{ source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] }];
  },
};

export default nextConfig;
