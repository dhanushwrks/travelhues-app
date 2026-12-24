import type { ExploreCreator } from "@/lib/explore/types";

/** Who wrote our own trips. No page of its own: every trip that is not a creator's is ours. */
export const travelhues: ExploreCreator = {
  username: "travelhues",
  name: "Travelhues",
  first: "Travelhues",
  headline: "Day-by-day trips with a map",
  bio: "Planned day by day by the Travelhues team, with a map, times and how to get between stops.",
  face: "/icon-192.png",
  cover: "/explore/hero.svg",
};

export const isOurs = (creator: { username: string }) => creator.username === travelhues.username;
