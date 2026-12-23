import type { Pin } from "@/components/explore/trip-map";
import type { ExploreDay, ExploreStop, Roads, Trip } from "@/lib/explore/types";

type Fixed = ExploreStop & { lat: number; lng: number };

const isFixed = (stop: ExploreStop): stop is Fixed => stop.lat !== undefined && stop.lng !== undefined;

/** The stops of a day that have a spot on the map, in order. */
export const fixedStops = (day: ExploreDay) => day.stops.filter(isFixed);

/** The stop of a day that anyone can read. */
export const openStop = (day: ExploreDay) => day.stops.find((stop) => !stop.locked);
export const lockedCount = (day: ExploreDay) => day.stops.filter((stop) => stop.locked).length;

export type MapView = { pins: Pin[]; roads?: string[]; joined: boolean };

/** What the map shows for the whole trip (day 0) or for one day. */
export function mapOf(trip: Pick<Trip, "days">, centres: Record<string, [number, number]>, roads: Roads | undefined, day: number): MapView {
  if (day > 0) {
    const today = trip.days[day - 1];
    const pins = fixedStops(today).map((stop, index) => ({ id: `stop-${index}`, label: String(index + 1), name: stop.name, sub: stop.note, lat: stop.lat, lng: stop.lng, locked: stop.locked }));
    if (pins.length > 0) return { pins, roads: roads?.days[day - 1], joined: true };
    const [lat, lng] = centres[today.place];
    return { pins: [{ id: "place", label: "", name: today.place, sub: "No fixed stop today", lat, lng, showName: true }], joined: false };
  }
  const places = [...new Set(trip.days.map((item) => item.place))];
  if (places.length > 1) {
    const pins = places.map((place) => {
      const first = trip.days.findIndex((item) => item.place === place) + 1;
      const [lat, lng] = centres[place];
      return { id: `day-${first}`, label: String(first), name: place, sub: `From day ${first}`, lat, lng, showName: true };
    });
    return { pins, roads: roads?.overview, joined: true };
  }
  // One base: show every stop, numbered by its day.
  const pins = trip.days.flatMap((item, index) => fixedStops(item).map((stop) => ({ id: `day-${index + 1}`, label: String(index + 1), name: stop.name, sub: `Day ${index + 1}`, lat: stop.lat, lng: stop.lng, locked: stop.locked })));
  if (pins.length > 0) return { pins, joined: false };
  const [lat, lng] = centres[places[0]];
  return { pins: [{ id: "place", label: "", name: places[0], sub: "", lat, lng, showName: true }], joined: false };
}
