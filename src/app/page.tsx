import type { Metadata } from "next";

import { ExploreHome } from "@/components/explore/home";
import { share } from "@/lib/explore/seo";

const title = "Travelhues: day-by-day travel itineraries with maps";
const description = "Read day-by-day itineraries for Thailand, Japan, Vietnam, Bali and Kerala, with a map, times, how to get around and what to book.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { ...share, title, description, url: "/" },
};

export default function HomePage() {
  return <ExploreHome />;
}
