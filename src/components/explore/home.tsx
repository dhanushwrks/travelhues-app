import Link from "next/link";

import { Hero } from "@/components/explore/hero";
import { Places, StructuredData } from "@/components/explore/pieces";
import { ExploreShell } from "@/components/explore/shell";
import { TripGrid } from "@/components/explore/trip-grid";
import { Calendar, Draft, Meet, Tour } from "@/components/explore/widgets";
import { centresOf, loadExploreCreators, loadPlaces, loadTrips, roadsOf, tripCard } from "@/lib/explore/load";
import { siteUrl } from "@/lib/site";

/** What a visitor sees at "/". Signed-in people get their own home. */
export async function ExploreHome() {
  const [trips, places, people] = await Promise.all([loadTrips(), loadPlaces(), loadExploreCreators()]);
  const destinations = places.filter(({ place }) => !place.within);
  const firsts = destinations.map(({ trips: here }) => here[0]);
  const cards = trips.map(tripCard);
  return (
    <ExploreShell>
      <StructuredData
        data={{
          "@type": "WebSite",
          name: "Travelhues",
          url: siteUrl,
          potentialAction: { "@type": "SearchAction", target: `${siteUrl}/places?q={search_term_string}`, "query-input": "required name=search_term_string" },
        }}
      />
      <Hero places={places.map(({ card, trips: here }) => ({ ...card, creators: [...new Set(here.map((trip) => trip.creator.name))].join(" ") }))} />
      <section className="p in">
        <Tour
          trips={firsts
            .filter((trip) => roadsOf(trip.slug))
            .map((trip) => ({ slug: trip.slug, title: trip.title, who: trip.who, days: trip.days, destination: trip.destination, about: trip.about, by: trip.creator.name, roads: roadsOf(trip.slug), centres: centresOf(trip) }))}
        />
      </section>
      <section className="p in" id="trips">
        <TripGrid trips={cards} limit={8} heading={<h2>Trips made by creators</h2>} />
      </section>
      <section className="p in">
        <Calendar trips={firsts.map(tripCard).filter((trip) => trip.months.length > 0)} thisMonth={new Date().getMonth() + 1} />
      </section>
      <section className="p in">
        <div className="top">
          <h2>Pick a destination</h2>
        </div>
        <Places places={destinations.map(({ card }) => card)} />
      </section>
      <section className="p in" id="creators">
        <div className="top">
          <h2>Meet the creators</h2>
        </div>
        <Meet people={people.map(({ creator, trips: own }) => ({ creator, trips: own.map(({ slug, title }) => ({ slug, title })) }))} />
      </section>
      <section className="p in">
        <div className="top">
          <h2>Guides, place by place</h2>
        </div>
        <ul className="guide">
          {destinations.map(({ place, card }) => {
            const best = place.facts.find((fact) => fact.title === "Best time");
            return (
              <li key={card.slug}>
                <Link href={`/places/${card.slug}`}>
                  <b>{card.name}</b>
                  {card.line}
                  {best ? <span>{best.text.split(".")[0]}</span> : null}
                </Link>
                <p className="in-it">
                  {places
                    .filter((item) => item.place.within === card.name)
                    .map((item) => (
                      <Link key={item.card.slug} href={`/places/${item.card.slug}`}>
                        {item.card.name}
                      </Link>
                    ))}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
      <Draft trips={firsts.map((trip) => ({ destination: trip.destination, first: trip.creator.first, titles: trip.days.map((day) => day.title) }))} />
    </ExploreShell>
  );
}
