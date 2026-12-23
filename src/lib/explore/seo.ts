import { openStop } from "@/lib/explore/pins";
import type { ExploreStop, Trip } from "@/lib/explore/types";
import { siteUrl } from "@/lib/site";

/** Next replaces the whole `openGraph` of the layout, so every page repeats these. */
export const share = { siteName: "Travelhues", locale: "en_IN" };

/** Who runs the site, for search engines. */
export const organization = { "@type": "Organization", "@id": "https://travelhues.in/#organization", name: "Travelhues", url: "https://travelhues.in", logo: `${siteUrl}/icon-512.png` };

/** "Krabi and Koh Lanta", "Kochi, Munnar and Alleppey". */
const list = (names: string[]) => [names.slice(0, -1).join(", "), names.at(-1)].filter(Boolean).join(" and ");

/** Says what people type: "6-day Japan itinerary: Tokyo and Kyoto". */
export function tripTitle(trip: Trip) {
  const towns = [...new Set(trip.route.map(({ place }) => place))].filter((place) => place !== trip.destination);
  const family = trip.who === "Family" ? "family " : "";
  const start = `${trip.days.length}-day`;
  return towns.length > 1 ? `${start} ${trip.destination} ${family}itinerary: ${list(towns)}` : `${trip.title}: ${start} itinerary`;
}

/** A sight people look up by name. Rides, airports and tips are part of a trip, not a page to find. */
export const isSight = (stop: ExploreStop) => stop.lat !== undefined && ["See", "Do", "Eat", "Shop"].includes(stop.kind);

/** The pages about sights that search engines should list. Two trips to one sight share the first page. */
export function sights(trips: Trip[]) {
  const seen = new Map<string, { trip: Trip; stop: ExploreStop; path: string }>();
  for (const trip of trips) {
    if (trip.unlisted) continue;
    for (const day of trip.days) {
      const stop = openStop(day);
      const key = `${stop?.name}, ${day.place}`;
      if (stop?.slug && isSight(stop) && !seen.has(key)) seen.set(key, { trip, stop, path: `/itineraries/${trip.slug}/${stop.slug}` });
    }
  }
  return seen;
}
