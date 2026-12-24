# travelhues-app overview

The public website app.travelhues.in, on Next.js 16: trips and places anyone can read. There is no sign-in here. Accounts, planning, bookings and creator tools are in the phone app (**travelhues-mapp**), and the admin panel is **travelhues-admin**.

## Run

```bash
npm install
npm run dev
```

`NEXT_PUBLIC_API_URL` points at **travelhues-api**. Our own trips show without it.

## Code map

| Area | Path |
|------|------|
| Routes | `src/app/` |
| UI | `src/components/explore/` |
| Trips, places and what the API adds | `src/lib/explore/` |
| Old addresses and app links | `next.config.ts`, `src/app/open/` |

The first web app (stories, hues, studio, plans, admin, guides) was removed on 2026-12-24. It is in git at `ed0fd5f`, with the 13 draft guides in `src/lib/guides.ts`.

## Related

- [concepts/explore-pages.md](concepts/explore-pages.md)
- [ecosystem.md](ecosystem.md)
- [SCHEMA.md](SCHEMA.md)
