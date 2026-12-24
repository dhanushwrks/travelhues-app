import type { MetadataRoute } from "next";

import { loadPlaces, loadTrips } from "@/lib/explore/load";
import { sights } from "@/lib/explore/seo";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [trips, places] = await Promise.all([loadTrips(), loadPlaces()]);
  return [
    ...["", "/itineraries", "/places", "/partners"].map((path) => ({ url: `${siteUrl}${path}` })),
    ...trips.filter((trip) => !trip.unlisted).map((trip) => ({ url: `${siteUrl}/itineraries/${trip.slug}` })),
    ...[...sights(trips).values()].map(({ path }) => ({ url: `${siteUrl}${path}` })),
    ...places.filter((place) => place.trips.some((trip) => !trip.unlisted)).map(({ card }) => ({ url: `${siteUrl}/places/${card.slug}` })),
  ];
}
