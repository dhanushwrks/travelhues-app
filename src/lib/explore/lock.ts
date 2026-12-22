import { placeSlug } from "@/lib/explore/places";
import type { ExploreDay, ExploreStop } from "@/lib/explore/types";

/** The stop anyone can read: the first one that is not just a tip. */
const openIndex = (stops: ExploreStop[]) => Math.max(0, stops.findIndex((stop) => stop.kind !== "Tip"));

/**
 * A day as the public pages may show it: one open stop, the rest in the app. This
 * runs on the server, so names and notes of locked stops never reach the browser.
 * Their kind, time and pin stay, to show that there is more.
 */
export function lockDay(day: ExploreDay, index: number): ExploreDay {
  if (day.stops.length === 0) return day;
  const open = openIndex(day.stops);
  const rest = day.stops.length - 1;
  const names = day.stops.map((stop) => stop.name).join(", ");
  return {
    ...day,
    summary: day.summary === names && rest > 0 ? `${day.stops[open].name} and ${rest} more` : day.summary,
    // The full text of a day names the stops that are locked.
    text: rest > 0 ? "" : day.text,
    stops: day.stops.map((stop, at) =>
      at === open
        ? { ...stop, slug: `day-${index + 1}-${placeSlug(stop.name)}` }
        : { kind: stop.kind, time: stop.time, lat: stop.lat, lng: stop.lng, name: "Locked stop", note: "", locked: true },
    ),
  };
}
