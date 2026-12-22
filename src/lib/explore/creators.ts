import type { ExploreCreator } from "@/lib/explore/types";

/** Sample creators whose trips we wrote. Everyone else comes from the API. */
export const writtenCreators: ExploreCreator[] = [
  {
    username: "mira-sen",
    name: "Mira Sen",
    first: "Mira",
    headline: "Courtyards, markets and long meals",
    bio: "I write about courtyards, markets, and the meal that makes a city stay with you.",
    face: "/explore/face-mira-sen.svg",
    cover: "/explore/kyoto-wide.svg",
    packs: [
      { name: "Slip-on shoes", why: "You take them off at temples and inns" },
      { name: "Coin purse", why: "Small places and buses like coins" },
      { name: "Light rain jacket", why: "Weather turns quickly in spring" }
    ]
  },
  {
    username: "dewi-putri",
    name: "Dewi Putri",
    first: "Dewi",
    headline: "Village paths and quiet corners of Bali",
    bio: "I write Ubud for people who want the village paths, not the traffic on the main road.",
    face: "/explore/face-dewi-putri.svg",
    cover: "/explore/ubud-wide.svg",
    packs: [
      { name: "Sarong", why: "For every temple gate" },
      { name: "Reef-safe sunscreen", why: "For the beaches in the south" },
      { name: "Insect repellent", why: "For evenings by the rice fields" }
    ]
  },
  {
    username: "linh-tran",
    name: "Linh Tran",
    first: "Linh",
    headline: "Hoi An and Hanoi, by bicycle and on foot",
    bio: "I write Hoi An the way it feels on a bicycle, not from a tour window.",
    face: "/explore/face-linh-tran.svg",
    cover: "/explore/hoi-an-wide.svg",
    packs: [
      { name: "Foldable tote", why: "For the market, and for the tailoring" },
      { name: "Bike light", why: "The lanes are dark after dinner" },
      { name: "Vietnam eSIM", why: "Maps and ride apps from the airport" }
    ]
  },
  {
    username: "ploy-suwan",
    name: "Ploy Suwan",
    first: "Ploy",
    headline: "Islands, ferries and Bangkok street food",
    bio: "Grew up between Bangkok and Krabi. I plan trips the way I would for a friend visiting home: fewer stops, the right ferry, and where to eat after.",
    face: "/explore/face-ploy-suwan.svg",
    cover: "/explore/krabi-wide.svg",
    packs: [
      { name: "Reef-safe sunscreen", why: "The boats do not supply it" },
      { name: "Dry bag, 10 litres", why: "For longtail boats, where you step into the water" },
      { name: "Thailand eSIM", why: "So the ferry tickets load when you land" }
    ]
  },
  {
    username: "rohan-iyer",
    name: "Rohan Iyer",
    first: "Rohan",
    headline: "Trips with kids, parents and a budget",
    bio: "Bengaluru dad who travels with the whole family. Vegetarian food that works, short transfers, and days that end before the kids do.",
    face: "/explore/face-rohan-iyer.svg",
    cover: "/explore/phuket-wide.svg",
    packs: [
      { name: "Foldable stroller", why: "Fits in a Bangkok taxi" },
      { name: "Kids’ swim vest", why: "Boats do not always have small sizes" },
      { name: "Travel insurance", why: "Check that it covers everyone in the family" }
    ]
  },
  {
    username: "arun-patel",
    name: "Arun Patel",
    first: "Arun",
    headline: "Temples, coffee, and night markets",
    bio: "I live between Chiang Mai lanes and the river, writing the stops I would send a friend.",
    face: "/explore/face-arun-patel.svg",
    cover: "/explore/chiang-mai-wide.svg",
    packs: [
      { name: "Light scarf", why: "Covers shoulders at temples" },
      { name: "Motion sickness tablets", why: "For the road to Pai" },
      { name: "Warm layer", why: "Cool-season evenings in the hills" }
    ]
  }
];
