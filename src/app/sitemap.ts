import type { MetadataRoute } from "next";

import { loadPlaces, loadTrips } from "@/lib/explore/load";
import { openStop } from "@/lib/explore/pins";
import { publicGuides } from "@/lib/guides";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const guides = publicGuides();
  const [trips, places] = await Promise.all([loadTrips(), loadPlaces()]);
  return [
    ...["", "/itineraries", "/places", "/about", "/contact", "/affiliate-disclosure", "/privacy", "/terms"].map((path) => ({ url: `${siteUrl}${path}` })),
    ...trips.filter((trip) => !trip.unlisted).map((trip) => ({ url: `${siteUrl}/itineraries/${trip.slug}` })),
    ...trips.filter((trip) => !trip.unlisted).flatMap((trip) => trip.days.flatMap((day) => openStop(day)?.slug ?? []).map((stop) => ({ url: `${siteUrl}/itineraries/${trip.slug}/${stop}` }))),
    ...places.filter((place) => place.trips.some((trip) => !trip.unlisted)).map(({ card }) => ({ url: `${siteUrl}/places/${card.slug}` })),
    ...(guides.length > 0 ? [{ url: `${siteUrl}/guides` }] : []),
    ...guides.map((guide) => ({ url: `${siteUrl}/guides/${guide.slug}`, lastModified: guide.checkedOn })),
  ];
}
