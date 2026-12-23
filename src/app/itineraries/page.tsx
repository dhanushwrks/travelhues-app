import type { Metadata } from "next";

import { StructuredData } from "@/components/explore/pieces";
import { ExploreShell } from "@/components/explore/shell";
import { TripGrid } from "@/components/explore/trip-grid";
import { loadTrips, tripCard } from "@/lib/explore/load";
import { share } from "@/lib/explore/seo";
import { siteUrl } from "@/lib/site";

const title = "Travel itineraries, 4 to 8 days, with maps";
const description = "Day-by-day plans for Thailand, Japan, Vietnam, Bali and Kerala: where to go, at what time, how to get between stops and what to book.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/itineraries" },
  openGraph: { ...share, title, description, url: "/itineraries", images: "/opengraph-image" },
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
