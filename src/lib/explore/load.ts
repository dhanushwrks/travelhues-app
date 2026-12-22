import { cache } from "react";

import { apiBase, mediaUrl } from "@/lib/api";
import { commuteModeLabel, formatCommuteDistance, formatCommuteMinutes } from "@/lib/commute";
import { countryLabel } from "@/lib/countries";
import { writtenCreators } from "@/lib/explore/creators";
import { writtenEntry } from "@/lib/explore/entry";
import { lockDay } from "@/lib/explore/lock";
import { drawingOf, placeSlug, writtenPlaces } from "@/lib/explore/places";
import roads from "@/lib/explore/roads.json";
import { writtenTrips } from "@/lib/explore/trips";
import type { EntryCard, ExploreCreator, ExploreDay, ExploreStop, Place, PlaceCard, Roads, StopKind, Trip, TripCard } from "@/lib/explore/types";
import { isSampleCreator } from "@/lib/sample-creators";
import { PUBLIC_CACHE_SECONDS } from "@/lib/server-cache";
import type { CommuteLeg, Itinerary, SpotType, Story } from "@/lib/types";

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const kinds: Record<SpotType, StopKind> = { stay: "Stay", food: "Eat", activity: "Do", sightseeing: "See", shop: "Shop", rental: "Go" };

/** Public API data. A page still works with our own trips when the API does not answer. */
async function read<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${apiBase}${path}`, { next: { revalidate: PUBLIC_CACHE_SECONDS }, signal: AbortSignal.timeout(8000) });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

const placeNamed = (name: string) => writtenPlaces.find((place) => place.name === name);
const smaller = (url: string) => url.replace(/([?&])w=\d+/, "$1w=900");

function monthsText(months: number[]) {
  if (months.length === 0) return "";
  const has = new Set(months);
  const runs = months
    .filter((month) => !has.has(month === 1 ? 12 : month - 1))
    .map((start) => {
      let end = start;
      while (has.has(end === 12 ? 1 : end + 1)) end = end === 12 ? 1 : end + 1;
      return start === end ? monthNames[start - 1] : `${monthNames[start - 1]} to ${monthNames[end - 1]}`;
    });
  return runs.join(", ") || "All year";
}

/** The first paragraph: creators put links and tips in the ones after it. */
const firstWords = (text: string) => text.split(/\n\s*\n/)[0].replace(/\s+/g, " ").trim();

/** The paragraphs a creator wrote, without the ones that only hold a link. */
const ownWords = (text: string) =>
  text
    .split(/\n\s*\n|\n/)
    .map((part) => part.trim())
    .filter((part) => part && !/https?:\/\//.test(part));

function hopText(leg: CommuteLeg) {
  const minutes = formatCommuteMinutes(leg.minutes);
  return [commuteModeLabel[leg.mode], formatCommuteDistance(leg.mapsDistanceM), minutes && `about ${minutes}`].filter(Boolean).join(", ");
}

function dayFromStory(story: Story, itinerary: Itinerary, index: number): ExploreDay {
  const day = itinerary.days[index];
  const place = story.destination.name;
  const stops: ExploreStop[] = [];
  for (const block of day.blocks) {
    if (block.kind !== "spot") continue;
    const spot = story.spots.find((item) => item.id === block.spotId && !item.locked);
    if (!spot) continue;
    stops.push({
      kind: kinds[spot.type],
      name: spot.title,
      note: firstWords(spot.description || block.body),
      details: ownWords(spot.description || block.body),
      ...(spot.images[0] ? { photo: smaller(mediaUrl(spot.images[0])) } : {}),
      lat: spot.lat,
      lng: spot.lng,
      ...(block.commute && stops.length > 0 ? { hop: hopText(block.commute) } : {}),
      ...(spot.type === "activity" ? { book: `${spot.title} ${place}` } : {}),
    });
  }
  const last = index === itinerary.days.length - 1;
  const stay = (itinerary.reservations ?? []).find((item) => item.type === "stay" && index >= item.fromDay && index <= item.toDay)?.title;
  const notes = day.blocks.flatMap((block) => (block.kind === "note" ? [block.body.trim()] : []));
  return {
    place,
    title: day.title,
    summary: stops.map((stop) => stop.name).join(", "),
    text: [day.brief?.trim(), ...notes].filter(Boolean).join(" "),
    ...(last ? {} : { stay: stay ?? `A room in ${place}` }),
    stops,
  };
}

function creatorOf(story: Story): ExploreCreator {
  const { username, displayName, bio, avatarUrl } = story.creator;
  return {
    username,
    name: displayName,
    first: displayName.split(" ")[0],
    headline: story.summary,
    bio,
    face: mediaUrl(avatarUrl),
    cover: mediaUrl(story.coverUrl),
    packs: [],
  };
}

/** Ready to show in public: free to read, at least two days, and something to do on each. */
function complete(story: Story, itinerary: Itinerary) {
  const open = new Set(story.spots.filter((spot) => !spot.locked && !spot.archived && spot.lat && spot.lng).map((spot) => spot.id));
  return (
    !itinerary.archived &&
    !itinerary.locked &&
    !itinerary.purchaseOnly &&
    itinerary.days.length > 1 &&
    itinerary.days.every((day) => day.blocks.some((block) => block.kind === "spot" && open.has(block.spotId)))
  );
}

function tripsFromStory(story: Story): Trip[] {
  if (story.archived) return [];
  const { username } = story.creator;
  const sample = isSampleCreator(username);
  const ready = story.itineraries.filter((itinerary) => complete(story, itinerary)).sort((a, b) => b.days.length - a.days.length);
  const place = story.destination.name;
  const destination = placeNamed(place)?.within ?? countryLabel(story.destination.country);
  const months = placeNamed(place)?.months ?? [];
  // Our own sample stories hold several cuts of the same trip. One is enough.
  return (sample ? ready.slice(0, 1) : ready).map((itinerary) => ({
    slug: `${story.slug}-${itinerary.slug}`,
    title: itinerary.title.toLowerCase().includes(place.toLowerCase()) ? itinerary.title : `${place}: ${itinerary.title}`,
    creator: writtenCreators.find((creator) => creator.username === username) ?? creatorOf(story),
    destination,
    photo: smaller(mediaUrl(itinerary.coverUrl || story.coverUrl)),
    unlisted: sample,
    style: itinerary.summary.replace(/\.$/, ""),
    route: [{ place, nights: itinerary.days.length - 1 }],
    about: {
      title: `A ${itinerary.days.length}-day ${place} itinerary`,
      text: [...new Set([story.summary, itinerary.summary])].filter(Boolean),
      best: monthsText(months),
      questions: [],
    },
    months,
    days: itinerary.days.map((_, index) => dayFromStory(story, itinerary, index)),
  }));
}

export const loadTrips = cache(async (): Promise<Trip[]> => {
  const written = writtenTrips.map((trip) => ({
    ...trip,
    creator: writtenCreators.find((creator) => creator.username === trip.creator)!,
    destination: placeNamed(trip.days[0].place)?.within ?? trip.days[0].place,
    unlisted: false,
  }));
  const stories = await read<Story[]>("/stories");
  // Only what may be public leaves this file.
  return [...written, ...(stories ?? []).flatMap(tripsFromStory)].map((trip) => ({ ...trip, days: trip.days.map(lockDay) }));
});

export async function loadTrip(slug: string) {
  return (await loadTrips()).find((trip) => trip.slug === slug);
}

export const roadsOf = (slug: string) => (roads as Record<string, Roads>)[slug];

export const goesTo = (trip: Trip, name: string) => trip.destination === name || trip.days.some((day) => day.place === name);

export const tripPicture = (trip: Trip) => (trip.photo ? trip.photo : `/explore/${trip.art}.svg`);

export const tripCard = (trip: Trip): TripCard => ({
  slug: trip.slug,
  title: trip.title,
  days: trip.days.length,
  who: trip.who,
  style: trip.style,
  picture: tripPicture(trip),
  destination: trip.destination,
  places: [...new Set(trip.days.map((day) => day.place))],
  months: trip.months,
  creator: { username: trip.creator.username, name: trip.creator.name, face: trip.creator.face },
});

/** Destinations first, then the places inside them. Only places a trip goes to. */
export async function loadPlaces(): Promise<{ place: Place; card: PlaceCard; trips: Trip[] }[]> {
  const trips = await loadTrips();
  const known = new Set(writtenPlaces.map((place) => place.name));
  const extra = new Map<string, Place>();
  for (const trip of trips) {
    const bare = { line: trip.about.text[0] ?? "", facts: [] };
    if (!known.has(trip.destination)) extra.set(trip.destination, { name: trip.destination, ...bare });
    for (const { place: name } of trip.route) {
      if (!known.has(name) && name !== trip.destination) extra.set(name, { name, within: trip.destination, ...bare });
    }
  }
  return [...writtenPlaces, ...extra.values()]
    .map((place) => ({ place, trips: trips.filter((trip) => goesTo(trip, place.name)) }))
    .filter((item) => item.trips.length > 0)
    .sort((a, b) => Number(Boolean(a.place.within)) - Number(Boolean(b.place.within)))
    .map(({ place, trips: here }) => {
      const drawing = drawingOf(place.name);
      const picture = drawing ? `/explore/${drawing}.svg` : tripPicture(here.find((trip) => trip.photo) ?? here[0]);
      return { place, trips: here, card: { name: place.name, slug: placeSlug(place.name), within: place.within, line: place.line, picture, count: here.length } };
    });
}

export async function loadExploreCreators() {
  const trips = await loadTrips();
  const all = new Map<string, { creator: ExploreCreator; trips: Trip[] }>();
  for (const trip of trips) {
    const entry = all.get(trip.creator.username) ?? { creator: trip.creator, trips: [] };
    entry.trips.push(trip);
    all.set(trip.creator.username, entry);
  }
  return [...all.values()];
}

/** What a creator sells. Empty until they have services on and payments are open. */
export async function loadServices(username: string) {
  const page = await read<{ paymentsOpen?: boolean; services?: { kind: string }[] }>(`/creators/${encodeURIComponent(username)}/page`);
  return page?.paymentsOpen ? (page.services ?? []).map((service) => service.kind) : [];
}

type EntryRules = {
  specific: boolean;
  checkedOn: string;
  rules: { title: string; sub: string; steps: string[]; links: { url: string; label: string }[] }[];
};

/** What to sort out before you go. `checkedOn` is set only for rules we checked for Indian passports. */
export async function loadEntry(destination: string): Promise<{ cards: EntryCard[]; checkedOn: string }> {
  if (writtenEntry[destination]) return { cards: writtenEntry[destination], checkedOn: "" };
  const entry = await read<EntryRules>(`/planner/entry?destination=${encodeURIComponent(destination)}&passport=IN`);
  if (!entry?.specific) return { cards: [], checkedOn: "" };
  return {
    checkedOn: entry.checkedOn,
    // The embassy moved its visa page, so that link is dead. The last one is the site you act on.
    cards: entry.rules.map(({ title, sub, steps, links }) => ({ title, sub, steps, link: links.filter((link) => !link.url.includes("thaiembassy.org")).at(-1) })),
  };
}

/** Where each place of a trip sits on the map. */
export function centresOf(trip: Trip): Record<string, [number, number]> {
  const stops = trip.days.flatMap((day) => day.stops.map((stop) => ({ ...stop, place: day.place })));
  return Object.fromEntries(
    [...new Set(trip.days.map((day) => day.place))].map((name) => {
      const known = placeNamed(name);
      const stop = stops.find((item) => item.place === name && item.lat !== undefined) ?? stops.find((item) => item.lat !== undefined);
      return [name, [known?.lat ?? stop?.lat ?? 0, known?.lng ?? stop?.lng ?? 0]];
    }),
  );
}
