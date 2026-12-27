# Domain glossary (app)

Shared product terms. This site only shows trips, places, creators and the partner page ([explore-pages.md](explore-pages.md)); hues, studio, storefront, listings and a traveller's trips belonged to the first web app, removed on 2026-12-24, and live on in the API and the phone app. API persistence details: **travelhues-api** wiki.

| Term | Meaning |
|------|---------|
| **Story** | Creator travel narrative keyed by slug; contains spots, itineraries, media. |
| **Spot** | Typed place (`stay`, `food`, `activity`, etc.) with geo, cost, images. |
| **Itinerary** | Multi-day plan with blocks (notes + spot references) and optional reservations. |
| **Hue** | Short-form video content in the hues feed (HLS stream URLs from API). |
| **Glimpse** | Lightweight story preview row; filterable via API `GET /glimpses`. |
| **Studio** | Creator workspace for managing story pieces, plans, storefront. |
| **TCC** | Travel creator console flows under `/login/tcc` and related studio paths. |
| **Storefront** | Creator commerce surface (posts, purchases). |
| **Trip** | Traveler trip planning / saved journey UX under `/trips`. |
| **Listing** | Affiliate stay or activity from `GET /listings/nearby`, rendered by `components/nearby-listings.tsx` at the bottom of `SpotSheet` (so it appears from story spot lists and itinerary spot blocks). Hidden for locked, rental and position-less spots. Cards are marked Partner; taps go through `GET /r/listings/:id/book`. |

When adding terms, link to the module page under `wiki/modules/` once it exists.
