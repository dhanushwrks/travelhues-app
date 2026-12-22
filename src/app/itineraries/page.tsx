import type { Metadata } from "next";

import { StructuredData } from "@/components/explore/pieces";
import { ExploreShell } from "@/components/explore/shell";
import { TripGrid } from "@/components/explore/trip-grid";
import { loadTrips, tripCard } from "@/lib/explore/load";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Day-by-day itineraries by travel creators",
  description: "Read real day plans with a map, times, how to get between stops and what to book. Pick one and make it yours.",
  alternates: { canonical: "/itineraries" },
};

export default async function ItinerariesPage() {
  const trips = await loadTrips();
  return (
    <ExploreShell>
      <StructuredData
        data={{
          "@type": "ItemList",
          itemListElement: trips.filter((trip) => !trip.unlisted).map((trip, index) => ({ "@type": "ListItem", position: index + 1, name: trip.title, url: `${siteUrl}/itineraries/${trip.slug}` })),
        }}
      />
      <section className="p in">
        <TripGrid trips={trips.map(tripCard)} heading={<h1 className="smaller">All trips</h1>} />
      </section>
    </ExploreShell>
  );
}
