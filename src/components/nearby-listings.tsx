"use client";

import { Star } from "lucide-react";
import { useEffect, useState } from "react";

import { formatInr } from "@/lib/format";
import {
  canRecommendAround,
  listingBookHref,
  listingRows,
  loadNearbyListings,
  trackListingImpressions,
  type ListingRow,
  type PublicListing,
} from "@/lib/listings";
import type { Spot } from "@/lib/types";

/**
 * Similar stays and nearby activities from the TravelHues affiliate account.
 * Renders nothing until there is something to book close to the spot.
 */
export function NearbyListings({ spot, surface }: { spot: Spot; surface: string }) {
  const [state, setState] = useState<{ spotId: string; rows: ListingRow[] }>({
    spotId: "",
    rows: [],
  });
  const eligible = canRecommendAround(spot);

  useEffect(() => {
    if (!eligible) return;
    let live = true;
    loadNearbyListings(spot)
      .then((data) => {
        if (!live) return;
        const rows = listingRows(spot, data);
        setState({ spotId: spot.id, rows });
        trackListingImpressions(
          rows.flatMap((row) => row.items.map((item) => item.id)),
          spot.id,
          surface,
        );
      })
      .catch(() => {
        if (live) setState({ spotId: spot.id, rows: [] });
      });
    return () => {
      live = false;
    };
    // The spot object is rebuilt on render; its id and position are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eligible, spot.id, spot.lat, spot.lng, surface]);

  if (!eligible || state.spotId !== spot.id || state.rows.length === 0) return null;

  return (
    <section className="space-y-5" aria-label="Book nearby">
      {state.rows.map((row) => (
        <div key={row.title} className="space-y-2.5">
          <h3 className="font-display text-xl leading-tight font-medium">{row.title}</h3>
          <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1">
            {row.items.map((item) => (
              <li key={item.id} className="w-56 shrink-0 snap-start">
                <ListingCard item={item} spotId={spot.id} surface={surface} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">
        Partner links. Travelhues may earn a commission if you book, at no extra cost to you.
      </p>
    </section>
  );
}

function ListingCard({
  item,
  spotId,
  surface,
}: {
  item: PublicListing;
  spotId: string;
  surface: string;
}) {
  return (
    <a
      href={listingBookHref(item, spotId, surface)}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="block overflow-hidden rounded-2xl bg-card ring-1 ring-border"
    >
      <div className="relative aspect-[4/3] bg-muted">
        {item.imageUrl ? (
          // Partner images come from arbitrary hosts, so next/image is not used.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.imageUrl} alt="" loading="lazy" className="size-full object-cover" />
        ) : null}
        <span className="absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">
          Partner
        </span>
      </div>
      <div className="space-y-1 p-3">
        <p className="line-clamp-2 text-sm leading-5 font-medium">{item.title}</p>
        <p className="text-xs text-muted-foreground">
          {[item.city, `${item.distanceKm} km away`].filter(Boolean).join(" · ")}
        </p>
        <div className="flex items-center justify-between gap-2 pt-1">
          <p className="text-sm font-medium">
            {item.priceInr > 0 ? (
              <>
                {formatInr(item.priceInr)}
                <span className="text-xs font-normal text-muted-foreground">
                  {" "}
                  / {item.priceUnit}
                </span>
              </>
            ) : (
              <span className="text-xs font-normal text-muted-foreground">
                See price on {item.partnerName}
              </span>
            )}
          </p>
          {item.rating > 0 ? (
            <p className="flex shrink-0 items-center gap-1 text-xs">
              <Star className="size-3 fill-current" />
              {item.rating.toFixed(1)}
            </p>
          ) : null}
        </div>
        <p className="pt-1 text-xs font-medium text-primary">
          {item.kind === "stay" ? "Check availability" : "Book on"} {item.partnerName}
        </p>
      </div>
    </a>
  );
}
