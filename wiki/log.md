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
