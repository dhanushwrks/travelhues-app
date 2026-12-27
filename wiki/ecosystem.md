# TravelHues ecosystem

Five repositories share product vocabulary and API contracts. Each repo has its own `wiki/`; keep this page aligned across repos when links or ports change.

| Repo | Role | Default local |
|------|------|----------------|
| `travelhues-mapp` | The product: Flutter app for travellers and creators, Android first | `flutter run` |
| `travelhues-api` | The one backend: NestJS API + Supabase | `npm run start:dev` → port **4000** |
| `travelhues-admin` | Admin website, admin.travelhues.in | `npm run dev -- --port 3002` |
| `travelhues-app` | Public website app.travelhues.in: trips, places, creators, joining by invite. No sign-in | `npm run dev` → port **3000** |
| `travelhues-landingpage` | travelhues.in: landing page, waitlist, privacy, terms. No wiki of its own | `node build.mjs` |

Typical checkout layout: sibling folders under the same parent directory (for example `Documents/travelhues-app`, `travelhues-api`, `travelhues-admin`).

## Integration

- This site and the admin website call the API via `NEXT_PUBLIC_API_URL`.
- App default API base when unset: see `src/lib/api.ts`.
- Admins sign in with `POST /admin/login`; `ADMIN_TOKEN` is only for scripts.
- Content schema: `travelhues-api/supabase/migrations/`.
- Shared client types: `travelhues-app/src/lib/types.ts`.

## Wiki workflow

1. Put immutable inputs in `raw/` (app also uses `seed/` for fixtures; link from `wiki/sources/`).
2. Distill into `wiki/` in the repo that owns the concern; cross-link from other repos instead of duplicating long prose.
3. When API or env contracts change, update **travelhues-api** wiki first, then app/admin concept pages.
