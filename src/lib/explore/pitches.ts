import type { Pitch } from "@/components/explore/actions";
import type { ExploreCreator, Trip } from "@/lib/explore/types";

/** Words for the "install the app" pop-up, by what someone wanted to do. */
export const explorePitch: Pitch = {
  title: "Keep exploring in the app",
  points: ["Browse every trip and creator", "Save the ones you like", "Change any day to suit you"],
  picture: "/explore/krabi.svg",
  screen: "Trips for you",
  rows: [
    ["Mira Sen", "Tokyo and Kyoto, first time"],
    ["Dewi Putri", "Ubud paths and Uluwatu cliffs"],
    ["Linh Tran", "Hanoi streets, Hoi An lanterns"],
    ["Rohan Iyer", "Kerala with family"],
  ],
};

export const planPitch: Pitch = {
  title: "Plan your trip in the app",
  points: ["Say where, when and who is coming", "Get a plan for each day, and change it", "Keep bookings and entry rules with it"],
  picture: "/explore/kyoto.svg",
  screen: "Your Japan trip",
  rows: [
    ["Day 1", "Land in Tokyo"],
    ["Day 2", "Temples and Shibuya"],
    ["Day 3", "Bullet train to Kyoto"],
    ["Day 4", "Fushimi Inari"],
  ],
};

export const notifyPitch = (wants: string): Pitch => ({
  title: "We will tell you when it is ready",
  points: ["News when we add new places", "An invite to try the app"],
  picture: "/explore/koh-lanta.svg",
  screen: "New places soon",
  rows: explorePitch.rows.slice(0, 3),
  wants,
});

const tripPhone = (trip: Trip) => ({
  picture: trip.photo ?? `/explore/${trip.art}.svg`,
  screen: trip.title,
  rows: trip.days.slice(0, 4).map((day, index): [string, string] => [`Day ${index + 1}`, day.title]),
});

export const takePitch = (trip: Trip): Pitch => ({
  title: "Make this trip yours",
  points: ["Put in your own dates", "Move, swap or remove anything", "Share it with the people going"],
  ...tripPhone(trip),
});

/** For the stops of a day that only the app shows. */
export const unlockPitch = (trip: Trip, day: number): Pitch => ({
  title: `See the rest of day ${day} in the app`,
  points: ["Every stop, with its time and how to get there", "Photos, tips and booking for each one", "Change the day to suit you"],
  ...tripPhone(trip),
});

export const savePitch = (trip: Trip): Pitch => ({
  title: "Save this trip in the app",
  points: ["Keep it with your other trips", "Open it on your phone while you travel", "Change any day to suit you"],
  ...tripPhone(trip),
});

export const followPitch = (creator: ExploreCreator, trips: Trip[]): Pitch => ({
  title: `Follow ${creator.first} in the app`,
  points: ["See new trips first", "Keep the ones you like in one place"],
  picture: creator.cover,
  screen: creator.name,
  rows: trips.map((trip) => [`${trip.days.length} days`, trip.title]),
});

export const helpPitch = (creator: ExploreCreator): Pitch => ({
  title: `Ask ${creator.first} in the app`,
  points: ["Send your question with your trip attached", "See the price before you pay", "Get the answer next to your plan"],
  picture: creator.cover,
  screen: `Message ${creator.first}`,
  rows: [["You", "Is two nights enough?"]],
});

export const packPitch = (creator: ExploreCreator): Pitch => ({
  title: `See what ${creator.first} packs`,
  points: ["Open the full list in the app", "Add things to your own trip"],
  picture: creator.cover,
  screen: "Packing list",
  rows: creator.packs.map((item) => ["To pack", item.name]),
});
