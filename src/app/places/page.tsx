import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AppButton } from "@/components/explore/actions";
import { Places } from "@/components/explore/pieces";
import { ExploreShell } from "@/components/explore/shell";
import { loadPlaces } from "@/lib/explore/load";
import { notifyPitch } from "@/lib/explore/pitches";
import { share } from "@/lib/explore/seo";

type Props = { searchParams: Promise<{ q?: string | string[] }> };

const title = "Where to go: places, best months and itineraries";
const description = "Pick a country or a town and read the trips that go there, with a map, the best months and what to sort out before you fly.";

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return {
    title,
    description,
    alternates: { canonical: "/places" },
    openGraph: { ...share, title, description, url: "/places", images: "/opengraph-image" },
    ...((await searchParams).q ? { robots: { index: false } } : {}),
  };
}

export default async function PlacesPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const asked = (Array.isArray(q) ? q[0] : (q ?? "")).trim().slice(0, 60);
  const places = await loadPlaces();
  const want = asked.toLowerCase();
  const hit = want ? (places.find(({ place }) => place.name.toLowerCase() === want) ?? places.find(({ place }) => place.name.toLowerCase().includes(want))) : undefined;
  if (hit) redirect(`/places/${hit.card.slug}`);
  return (
    <ExploreShell>
      {asked ? (
        <section className="in">
          <Link className="back" href="/">
            New search
          </Link>
          <div className="none">
            <h1 className="smaller">No trips for “{asked}” yet</h1>
            <p>Creators are adding places all the time. Tell us where to send news when this one is ready.</p>
            <div className="act">
              <AppButton pitch={notifyPitch(asked)}>Tell me when it is ready</AppButton>
              <Link className="b w" href="/itineraries">
                See all trips
              </Link>
            </div>
          </div>
        </section>
      ) : null}
      <section className="p in">
        <div className="top">{asked ? <h2>Places with trips today</h2> : <h1 className="smaller">Pick a destination</h1>}</div>
        <Places places={places.filter(({ place }) => !place.within).map(({ card }) => card)} />
      </section>
      <section className="p in">
        <div className="top">
          <h2>Towns and islands</h2>
        </div>
        <Places places={places.filter(({ place }) => place.within).map(({ card }) => card)} />
      </section>
    </ExploreShell>
  );
}
