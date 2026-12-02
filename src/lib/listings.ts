import { apiBase } from "@/lib/api";
import { cachedClientGet } from "@/lib/client-fetch-cache";
import { readCookie } from "@/lib/browser-session";
import type { Spot } from "@/lib/types";

/** Affiliate stay or activity shown under a creator spot. */
export type PublicListing = {
  id: string;
  kind: "stay" | "activity";
  title: string;
  summary: string;
  imageUrl: string;
  partnerName: string;
  city: string;
  country: string;
  priceInr: number;
  priceUnit: "night" | "person";
  rating: number;
  reviewCount: number;
  tags: string[];
  distanceKm: number;
  bookPath: string;
};

export type NearbyListings = { stays: PublicListing[]; activities: PublicListing[] };

export type ListingRow = { title: string; items: PublicListing[] };

/** Spots we never recommend around: no real position, or nothing to book nearby. */
export function canRecommendAround(spot: Spot) {
  if (spot.locked || spot.type === "rental") return false;
  if (!Number.isFinite(spot.lat) || !Number.isFinite(spot.lng)) return false;
  return !(spot.lat === 0 && spot.lng === 0);
}

/**
 * Same-kind row first ("Similar stays nearby" on a stay), then the other kind.
 * Food, sightseeing and shops get stays first because that is the bigger booking.
 */
export function listingRows(spot: Spot, data: NearbyListings): ListingRow[] {
  const stays: ListingRow = {
    title: spot.type === "stay" ? "Similar stays nearby" : "Stays nearby",
    items: data.stays,
  };
  const activities: ListingRow = {
    title: spot.type === "activity" ? "Similar activities nearby" : "Things to do nearby",
    items: data.activities,
  };
  const rows = spot.type === "activity" ? [activities, stays] : [stays, activities];
  return rows.filter((row) => row.items.length > 0);
}

export function loadNearbyListings(spot: Spot): Promise<NearbyListings> {
  const params = new URLSearchParams({
    lat: String(spot.lat),
    lng: String(spot.lng),
    limit: "6",
  });
  if (spot.tags.length) params.set("tags", spot.tags.slice(0, 8).join(","));
  const path = `/listings/nearby?${params}`;
  return cachedClientGet(
    `listings:${path}`,
    async () => {
      const response = await fetch(`${apiBase}${path}`);
      if (!response.ok) return { stays: [], activities: [] };
      return (await response.json()) as NearbyListings;
    },
    5 * 60_000,
  );
}

export function listingBookHref(listing: PublicListing, spotId: string, surface: string) {
  const params = new URLSearchParams({ spot: spotId, s: surface });
  return `${apiBase}${listing.bookPath}?${params}`;
}

export function trackListingImpressions(listingIds: string[], spotId: string, surface: string) {
  if (!listingIds.length) return;
  const token = readCookie("th_access");
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  void fetch(`${apiBase}/listings/events`, {
    method: "POST",
    headers,
    body: JSON.stringify({ type: "impression", listingIds, spotId, surface }),
    keepalive: true,
  }).catch(() => undefined);
}
