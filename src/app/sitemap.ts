import type { MetadataRoute } from "next";

import { loadPlaces, loadTrips } from "@/lib/explore/load";
import { sights } from "@/lib/explore/seo";
import { publicGuides } from "@/lib/guides";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const guides = publicGuides();
  const [trips, places] = await Promise.all([loadTrips(), loadPlaces()]);
  return [
    ...["", "/itineraries", "/places", "/partners", "/about", "/contact", "/affiliate-disclosure", "/privacy", "/terms"].map((path) => ({ url: `${siteUrl}${path}` })),
    ...trips.filter((trip) => !trip.unlisted).map((trip) => ({ url: `${siteUrl}/itineraries/${trip.slug}` })),
    ...[...sights(trips).values()].map(({ path }) => ({ url: `${siteUrl}${path}` })),
    ...places.filter((place) => place.trips.some((trip) => !trip.unlisted)).map(({ card }) => ({ url: `${siteUrl}/places/${card.slug}` })),
    ...(guides.length > 0 ? [{ url: `${siteUrl}/guides` }] : []),
    ...guides.map((guide) => ({ url: `${siteUrl}/guides/${guide.slug}`, lastModified: guide.checkedOn })),
  ];
}
