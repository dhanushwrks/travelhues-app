# Public pages

Pages that anyone can read, and that a partner looks at before accepting us: `/about`, `/contact`, `/affiliate-disclosure`, `/privacy`, `/terms`, `/guides`. They share `src/components/info-page.tsx` and `site-footer.tsx`, and are open in `src/proxy.ts`. `sitemap.ts` and `robots.ts` list them.

## Facts to set

`src/lib/site.ts` reads `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_BUSINESS_NAME`. Without an email the contact page shows only the social links.

The privacy and terms pages describe what the product does. They have not been read by a lawyer.

## Guides

`src/lib/guides.ts`. Every fact comes from a source listed on the guide, with the day it was checked. A guide is a draft until a person has read it: set `reviewedOn` to publish it. On the live site (`VERCEL_ENV=production`) drafts do not exist; locally and on preview deployments they show with a label.

Booking links go to `GET /r/go/:partner` on the API with `rel="sponsored nofollow"`, under the disclosure.

## Sample creators

`src/lib/sample-creators.ts` lists the profiles we made up. They carry a "Sample profile" badge, or "(sample)" where space is short. Remove a name here when its profile is removed.
