export type StopKind = "See" | "Eat" | "Do" | "Go" | "Shop" | "Stay" | "Tip";

export type ExploreStop = {
  kind: StopKind;
  name: string;
  note: string;
  lat?: number;
  lng?: number;
  /** A suggested time of day, such as "9:00 am". */
  time?: string;
  /** How you reach this stop from the one before. */
  hop?: string;
  /** What to search for on a partner's site. Only stops you can book have it. */
  book?: string;
  /** Its details page, under the trip. Only the open stop of a day has one. */
  slug?: string;
  /** More to read and a photo, from the creator. */
  details?: string[];
  photo?: string;
  /** Read in the app only: no name or note here. */
  locked?: true;
};

export type ExploreDay = {
  place: string;
  title: string;
  summary: string;
  text: string;
  /** Where you sleep. The last day has none. */
  stay?: string;
  stops: ExploreStop[];
};

export type Question = { ask: string; answer: string };

export type WrittenTrip = {
  slug: string;
  title: string;
  creator: string;
  /** A drawing in public/explore. */
  art?: string;
  who?: "Couple" | "Family" | "Friends";
  style: string;
  route: { place: string; nights: number }[];
  about: { title: string; text: string[]; best: string; questions: Question[] };
  /** Good months to go, 1 to 12. */
  months: number[];
  days: ExploreDay[];
};

export type Trip = Omit<WrittenTrip, "creator"> & {
  creator: ExploreCreator;
  /** The country or region people search for: Thailand, Bali, Kerala. */
  destination: string;
  photo?: string;
  /** Where its places are, for a trip whose stops have no position. */
  centres?: Record<string, [number, number]>;
  /** Kept out of search engines: seeded trips that nobody has checked. */
  unlisted: boolean;
};

export type ExploreCreator = {
  username: string;
  name: string;
  first: string;
  headline: string;
  bio: string;
  /** Empty when they have no picture. */
  face: string;
  cover: string;
  packs: { name: string; why: string }[];
};

export type Place = {
  name: string;
  /** The destination it belongs to. A destination has none. */
  within?: string;
  lat?: number;
  lng?: number;
  months?: number[];
  line: string;
  facts: { title: string; text: string }[];
};

/** A place with a picture and the number of trips that go there. */
export type PlaceCard = { name: string; slug: string; within?: string; line: string; picture: string; count: number };

/** Just enough of a trip for a card. */
export type TripCard = {
  slug: string;
  title: string;
  days: number;
  who?: string;
  style: string;
  picture: string;
  destination: string;
  places: string[];
  months: number[];
  creator: Pick<ExploreCreator, "username" | "name" | "face">;
};

export type EntryCard = { title: string; sub: string; steps: string[]; link?: { url: string; label: string } };

/** Road paths between the pins of a day, "lng,lat lng,lat". Empty where the way is by boat, train, air or foot. */
export type Roads = { overview: string[]; days: string[][] };
