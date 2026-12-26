# Explore pages

The whole site. A visitor can search a destination and read a trip on a map. Anything that needs an account opens a pop-up about the app.

| Path | What it shows |
|------|---------------|
| `/` | Home |
| `/itineraries`, `/itineraries/[slug]` | All trips, and one trip with its map, days, entry facts and questions |
| `/places`, `/places/[slug]` | All places, and one place. `/places?q=` handles a search with no match |
| `/partners` | For travel creators: a phone that shows a creator page (`phone-demo.tsx`, made-up creator), "We grow as you grow" (same promise as the invite email and travelhues.in), what both sides get, early access, app codes, a form to ask for a call. `?invite=` adds the button that opens the account, and keeps the address from other sites |
| `/join/[token]` | A creator's invite: email, about you, accounts, last step, then congratulations and the app codes. Not for search engines. `/join/instagram` is where Instagram sends them back |
| `/get/android`, `/get/ios` | Where the QR codes point: the store page when `NEXT_PUBLIC_PLAY_STORE_URL` or `NEXT_PUBLIC_APP_STORE_URL` is set, else `/partners#app` |
| `/creators/[username]` | A creator with a trip picked in the admin panel. Our own trips say "By Travelhues" and have no such page |
| `/join`, `/trip-invite/…`, `/u/…`, `/stories/…` | Links the phone app and the API send out. `/open/[...path]` says what it is and opens the app |
| `/about`, `/contact`, `/privacy`, `/terms`, `/affiliate-disclosure` | Go to travelhues.in |
| Pages of the first web app | Go to `/` (`next.config.ts`) |

## Where the content comes from

- Written trips, places and entry facts: `src/lib/explore/{trips,places,entry}.ts`.
- Creators' trips picked in the admin panel join them in `load.ts`, from `/website/trips`.
- Thailand entry facts come from the API. Other countries link to official sites.
- Drawings are made by `scripts/explore-art.mjs`. Edit the script and run it again; do not edit the SVG files.
- `scripts/upload-trip-art.mjs` copies the place drawings to the public `trip-art` bucket as WebP, for the app. The web pages keep their own SVG files.
- Road paths for written trips are stored in `roads.json` (OpenStreetMap). API trips ask Google once a day per browser.
- `lockDay` (`src/lib/explore/lock.ts`) runs on the server for every trip: the first stop that is not a tip stays open, the others keep only kind, time and pin. A day's `summary` stays public, so do not name locked stops in it.
- Text for the open stops of our own trips is in `stop-notes.ts`, by "slug/day"; creators' stops use their own words and photo.
- Map colours live in `quietMapStyle` (`src/lib/explore/google-maps.ts`) and apply to every flat map. "See it in 3D" opens Google's 3D map (`trip-map-3d.tsx`); it loads on tap because each opening is billed. Its imagery cannot be recoloured, and buildings exist only in some countries (Japan yes, Thailand hills only).

## Rules

- A partner link opens only after a tap, through the API redirect, with the disclosure next to it.
- No reviews, ratings or prices are made up. A trip without reviews says so.
- Sample creators carry the label, stay out of search engines, and are never named as a page's author in structured data. Trips that come from their API stories are also kept out.
- "Get help from" a creator appears only when the API lists open services, which needs payments.

## Settings

- `NEXT_PUBLIC_SITE_URL`: the address used in canonical links and the sitemap.
- `NEXT_PUBLIC_PLAY_STORE_URL`: when set, the pop-up links to Google Play. Until then it takes an email for a test invite.

## Google sign-in of the phone app

It returns to this site with a token after `#`. The script in `layout.tsx` hands it back to the app. Keep it.
