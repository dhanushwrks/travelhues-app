# Wiki log (travelhues-app)

Append-only timeline. Prefix: `## [YYYY-MM-DD] type | title`

## [2026-10-02] bootstrap | LLM Wiki layout

Initialized wiki per Karpathy LLM Wiki pattern; seeded index, glossary, ecosystem, and sources from existing `seed/` docs.

## [2026-10-02] update | Flight deals browse UX

Deals list: origin filter and sort bottom sheets, paginated API, compact cards; detail page with route, baggage, plans, and country creators.

## [2026-10-02] update | Explore hues and flight deals seed

Explore Hues row uses country filter again; flight deals contract notes API auto-seed (5 origins per destination, default Hues).

## [2026-12-04] feature | Nearby affiliate listings in spot sheet

`SpotSheet` now shows "Similar stays nearby" / "Things to do nearby" carousels (`src/lib/listings.ts`, `src/components/nearby-listings.tsx`). Stay spots lead with stays, activity spots with activities, other spots with stays. Impressions are posted once per sheet open.

## [2026-12-22] feature | Public pages for partners

Added about, contact, affiliate disclosure and thirteen draft guides; rewrote privacy and terms; site footer, sitemap and robots; "Sample profile" labels on seeded creators. The login footer now links to our own terms and privacy pages, not the addresses in settings. Details: [concepts/public-pages.md](concepts/public-pages.md).

## [2026-12-22] update | Delete account

The delete dialog says what goes and asks the person to type DELETE. Privacy and terms explain deletion in account settings. Publish together with the API change (travelhues-api `wiki/concepts/account-deletion.md`).

## [2026-12-22] feature | Public explore pages

Signed-out home, itineraries, places and creator storefronts, with a map, partner booking and an app pop-up. The app navigation is hidden on these pages (`src/lib/explore/paths.ts`). Details: [concepts/explore-pages.md](concepts/explore-pages.md).

## [2026-12-22] feature | Map colours and a 3D trip map

Flat maps use Travelhues colours, and trip maps can open in 3D. Details: [concepts/explore-pages.md](concepts/explore-pages.md).

## [2026-12-22] feature | Locked stops and details pages

Each day shows its first stop; the rest open the app pop-up and never reach the browser by name. Open stops have a page at `/itineraries/[slug]/[stop]`. Details: [concepts/explore-pages.md](concepts/explore-pages.md).

## [2026-12-23] feature | The home picture moves

`scripts/explore-art.mjs` now puts the motion inside the `hero*.svg` files, like the scene on travelhues.in: the plane, sun, hills, clouds, waves and palms. Adding `#still` to the address stops it, which the pause button uses. Reduced motion shows the resting picture. Trip pictures are unchanged. The plane's path (`way`) starts right of the heading and stays below the buttons on phones.

## [2026-12-23] feature | Search engines can read the public pages

- `htmlLimitedBots: /.*/` in `next.config.ts` keeps titles, canonical links and `noindex` in `<head>`. Next streamed them into the body before.
- Titles say what people type (`src/lib/explore/seo.ts`). They do not say "by travel creators" while the profiles are samples.
- Only sights have a stop page in search. Rides, airports and tips are `noindex`. A sight in two trips points to one page.
- The app's own pages send `X-Robots-Tag: noindex` (`src/proxy.ts`, `isSearchPath`).
- Public pages on travelhues.vercel.app go to app.travelhues.in for visitors who are not signed in.
- Destination pages show the entry rules. The title mentions visas only where the API has checked rules.

## [2026-12-23] fix | Public pages load in their own colours

`src/app/loading.tsx` showed the signed-in app's placeholder everywhere. Public pages now use `components/explore/skeleton.tsx`: same header, warm colours and card shapes. `PublicPage` in `app-shell.tsx` says which one to show.

## [2026-12-23] change | Creators' trips show only when picked

`loadTrips` reads `/website/trips` instead of `/stories`: our own trips, then the creators' trips an admin picked. Trips made in the app show too; their stops have no position, so the map shows their places (`Trip.centres`). Without an answer from the API only our own trips show. The app's own pages still read `/stories`.

## [2026-12-24] change | Only trips and places

Sign-in and every page of the first web app are gone; their addresses lead to the home page. Links that the phone app and API send out open a page that leads to the app. Legal pages live on travelhues.in only. Our nine trips are "By Travelhues", without sample creators. Details: [concepts/explore-pages.md](concepts/explore-pages.md).

## [2026-12-24] change | API address

`src/lib/api.ts` uses `https://api.travelhues.in`.

## [2026-12-24] feature | Page for travel creators

New `/partners` and `/get/[platform]`, linked from the invite email. `public/partners/` holds pictures the email uses: keep their names. The form needs the API with `/callback-requests`, so deploy the API first.

## [2026-12-24] feature | Creators set up their page at /join/[token]

Four steps in the public theme (`components/partners/join-flow.tsx`, `join.css`, `lib/join.ts`), then congratulations, the app codes and "waiting for approval". What is typed stays in the browser tab (`sessionStorage`), without the password, so going to Instagram and back loses nothing. Instagram returns to `/join/instagram`. The page is `noindex` and sends no referrer. Needs the API with `/invites/:token/email`: deploy the API first. Rules: `partner-invites` page in the travelhues-api wiki.

## [2026-12-26] feature | "We grow as you grow" on /partners

A red card after the demo: free to join, a share only of what is sold, own affiliate links earn for the creator. The invite email and travelhues.in say the same.

## [2026-12-27] lint | Ecosystem and glossary

The ecosystem page has the landing page and says what this site is now. The glossary says which terms this site still uses, since the first web app was removed on 2026-12-24.
