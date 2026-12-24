import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppButton } from "@/components/explore/actions";
import { Picture } from "@/components/explore/picture";
import { Card, count, Know, Person, Questions, StructuredData } from "@/components/explore/pieces";
import { ExploreShell } from "@/components/explore/shell";
import { isOurs } from "@/lib/explore/creators";
import { loadEntry, loadPlaces, tripCard } from "@/lib/explore/load";
import { planPitch } from "@/lib/explore/pitches";
import { placeSlug } from "@/lib/explore/places";
import { share } from "@/lib/explore/seo";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const find = async (slug: string) => (await loadPlaces()).find(({ card }) => card.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find((await params).slug);
  if (!found) notFound();
  const { place, card, trips } = found;
  const best = place.facts.find((fact) => fact.title === "Best time")?.text.split(".")[0];
  // Only promise visa rules where we have checked ones to show.
  const checked = !place.within && (await loadEntry(place.name)).checkedOn;
  const title = `${place.name} itinerary, best time${checked ? " and visa for Indians" : " and map"}`;
  const description = `${place.line} ${count(trips.length, "day-by-day trip")} with a map.${best ? ` Best time to go: ${best}.` : ""}`;
  return {
    title,
    description,
    alternates: { canonical: `/places/${card.slug}` },
    openGraph: { ...share, title, description, url: `/places/${card.slug}` },
    ...(trips.every((trip) => trip.unlisted) ? { robots: { index: false } } : {}),
  };
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params;
  const places = await loadPlaces();
  const found = places.find(({ card }) => card.slug === slug);
  if (!found) notFound();
  const { place, card, trips } = found;
  const entry = place.within ? { cards: [], checkedOn: "" } : await loadEntry(place.name);
  const inside = places.filter((item) => item.place.within === place.name);
  const people = [...new Map(trips.filter((trip) => !isOurs(trip.creator)).map((trip) => [trip.creator.username, trip.creator])).values()];
  const questions = trips.flatMap((trip) => trip.about.questions).slice(0, 6);
  const url = `${siteUrl}/places/${card.slug}`;
  return (
    <ExploreShell>
      <StructuredData
        data={{
          "@graph": [
            { "@type": "TouristDestination", name: place.name, description: place.line, url, ...(place.lat ? { geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng } } : {}) },
            {
              "@type": "BreadcrumbList",
              itemListElement: [["Travelhues", siteUrl], ["Places", `${siteUrl}/places`], ...(place.within ? [[place.within, `${siteUrl}/places/${placeSlug(place.within)}`]] : []), [place.name, url]].map(
                ([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item }),
              ),
            },
          ],
        }}
      />
      <div className="in">
        <Link className="back" href="/places">
          All places
        </Link>
        <div className="cover">
          <Picture src={card.picture.startsWith("/explore/") ? card.picture.replace(".svg", "-wide.svg") : card.picture.replace(/([?&])w=\d+/, "$1w=1600")} eager />
        </div>
      </div>
      <section className="in p near">
        <div className="top">
          <h1 className="smaller">{place.name} itineraries</h1>
          <AppButton pitch={planPitch}>Plan my own {place.name} trip</AppButton>
        </div>
        <div className="grid">
          {trips.map((trip) => (
            <Card key={trip.slug} trip={tripCard(trip)} />
          ))}
        </div>
      </section>
      <section className="p in">
        <div className="top">
          <h2>Planning a trip to {place.name}</h2>
        </div>
        <p className="bio lead">{place.line}</p>
        {inside.length > 0 ? (
          <div className="seg lead">
            {inside.map((item) => (
              <Link key={item.card.slug} className="b w s" href={`/places/${item.card.slug}`}>
                {item.card.name}
              </Link>
            ))}
          </div>
        ) : null}
        <div className="facts4">
          {place.facts.map((fact) => (
            <div key={fact.title}>
              <h3>{fact.title}</h3>
              <p>{fact.text}</p>
            </div>
          ))}
        </div>
      </section>
      <Know entry={entry} title={`Before you go to ${place.name}`} />
      {questions.length > 0 ? (
        <section className="p in">
          <div className="top">
            <h2>{place.name} questions</h2>
          </div>
          <Questions questions={questions} />
        </section>
      ) : null}
      {people.length > 0 ? (
        <section className="p in">
          <div className="top">
            <h2>Creators who know {place.name}</h2>
          </div>
          <div className="people">
            {people.map((creator) => (
              <Person key={creator.username} creator={creator} trips={trips.filter((trip) => trip.creator.username === creator.username)} />
            ))}
          </div>
        </section>
      ) : null}
      <div className="end" />
    </ExploreShell>
  );
}
