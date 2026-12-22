import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppButton } from "@/components/explore/actions";
import { By, Card, count, Dock, Questions, StructuredData } from "@/components/explore/pieces";
import { ExploreShell } from "@/components/explore/shell";
import { TripView } from "@/components/explore/trip-view";
import { SampleBadge } from "@/components/sample-badge";
import { centresOf, goesTo, loadEntry, loadTrip, loadTrips, roadsOf, tripCard } from "@/lib/explore/load";
import { savePitch, takePitch } from "@/lib/explore/pitches";
import { placeSlug } from "@/lib/explore/places";
import type { Trip } from "@/lib/explore/types";
import { isSampleCreator } from "@/lib/sample-creators";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = await loadTrip((await params).slug);
  if (!trip) return {};
  const title = `${trip.title}: ${trip.days.length}-day itinerary with map`;
  const description = shorten(trip.about.text.join(" "));
  return {
    title,
    description,
    alternates: { canonical: `/itineraries/${trip.slug}` },
    openGraph: { title, description, type: "article", url: `/itineraries/${trip.slug}` },
    ...(trip.unlisted ? { robots: { index: false } } : {}),
  };
}

export default async function ItineraryPage({ params }: Props) {
  const trip = await loadTrip((await params).slug);
  if (!trip) notFound();
  const [trips, entry] = await Promise.all([loadTrips(), loadEntry(trip.destination)]);
  const shared = (other: Trip) => trip.route.filter(({ place }) => goesTo(other, place)).length + Number(other.destination === trip.destination);
  const more = trips
    .filter((other) => other.slug !== trip.slug)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 3);
  const nights = trip.route.map(({ place, nights: n }) => `${place} ${count(n, "night")}`).join(", ");
  const take = takePitch(trip);
  return (
    <ExploreShell>
      <StructuredData data={{ "@graph": graph(trip) }} />
      <div className="in">
        <Link className="back" href="/itineraries">
          Back to trips
        </Link>
        <div className="head">
          <div>
            <h1>{trip.title}</h1>
            <div className="facts">
              <By creator={trip.creator} />
              <SampleBadge username={trip.creator.username} />
              <span>
                {count(trip.days.length, "day")}
                {trip.who ? `, ${trip.who.toLowerCase()}` : ""}
              </span>
              <span>{nights}</span>
            </div>
          </div>
          <div className="act only-wide">
            <AppButton pitch={take}>Use this trip</AppButton>
            <AppButton pitch={savePitch(trip)} className="b w">
              Save
            </AppButton>
          </div>
        </div>
      </div>
      <Dock trip={trip} />
      <TripView trip={trip} roads={roadsOf(trip.slug)} centres={centresOf(trip)} take={take} />
      <section className="in p about">
        <div>
          <h2>{trip.about.title}</h2>
          {trip.about.text.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <dl>
          {[
            ["Best months", trip.about.best],
            ["Nights", trip.route.map(({ place, nights: n }) => `${place} ${n}`).join(", ")],
            ["Good for", trip.who ?? ""],
            ["Style", trip.style],
          ]
            .filter(([, value]) => value)
            .map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
        </dl>
      </section>
      {entry.cards.length > 0 ? (
        <section className="in p">
          <div className="top">
            <h2>Know before you go</h2>
            <p className="note">{entry.checkedOn ? `For Indian passports. Checked ${longDate(entry.checkedOn)}.` : "Check the official site for your passport."}</p>
          </div>
          <div className="know">
            {entry.cards.map((card, index) => (
              <details key={card.title} open={index === 0}>
                <summary>
                  <b>{card.title}</b>
                  <span>{card.sub}</span>
                </summary>
                <ul>
                  {card.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
                {card.link ? (
                  <a href={card.link.url} target="_blank" rel="noopener">
                    {card.link.label}
                  </a>
                ) : null}
              </details>
            ))}
          </div>
        </section>
      ) : null}
      {trip.about.questions.length > 0 ? (
        <section className="in p">
          <div className="top">
            <h2>Questions people ask</h2>
          </div>
          <Questions questions={trip.about.questions} />
        </section>
      ) : null}
      <section className="in p">
        <div className="top">
          <h2>Reviews</h2>
        </div>
        <div className="none">
          <h3>No reviews yet</h3>
          <p>Only people who took this trip can review it. They will tell you if the pace was right, which stop was worth it, and what they changed.</p>
          <AppButton pitch={take} className="b w">
            Take it first
          </AppButton>
        </div>
      </section>
      <section className="in p">
        <div className="top">
          <h2>More itineraries</h2>
        </div>
        <div className="grid">
          {more.map((other) => (
            <Card key={other.slug} trip={tripCard(other)} />
          ))}
        </div>
      </section>
      <div className="plan">
        <div className="in">
          <div>
            <h2>Start planning your trip with this itinerary</h2>
            <p>
              {trip.creator.first} has done the hard part. Add your dates and the {trip.days.length} days are yours to change.
            </p>
            <AppButton pitch={take}>Start with this itinerary</AppButton>
          </div>
          <ol className="week">
            {[
              ["Dates", "Pick when you fly"],
              ["People", "Invite who is coming"],
              ["Days", "Move, swap or remove stops"],
              ["Papers", "Keep tickets and checks together"],
            ].map(([name, text]) => (
              <li key={name}>
                <b>{name}</b>
                {text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </ExploreShell>
  );
}

const longDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const shorten = (text: string) => (text.length <= 155 ? text : `${text.slice(0, text.lastIndexOf(" ", 154))}…`);

/** What search engines read: the trip, where the page sits, and the questions it answers. */
function graph(trip: Trip) {
  const url = `${siteUrl}/itineraries/${trip.slug}`;
  const crumbs = [
    ["Travelhues", siteUrl],
    ["Trips", `${siteUrl}/itineraries`],
    [trip.destination, `${siteUrl}/places/${placeSlug(trip.destination)}`],
    [trip.title, url],
  ];
  return [
    {
      "@type": "TouristTrip",
      name: trip.title,
      description: trip.about.text.join(" "),
      url,
      // A made-up profile is not an author.
      provider: isSampleCreator(trip.creator.username) ? { "@type": "Organization", name: "Travelhues", url: siteUrl } : { "@type": "Person", name: trip.creator.name, url: `${siteUrl}/creators/${trip.creator.username}` },
      itinerary: {
        "@type": "ItemList",
        itemListElement: trip.days
          .flatMap((day) => day.stops.filter((stop) => !stop.locked && stop.lat !== undefined))
          .map((stop, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: { "@type": "Place", name: stop.name, description: stop.note, geo: { "@type": "GeoCoordinates", latitude: stop.lat, longitude: stop.lng } },
          })),
      },
    },
    { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })) },
    ...(trip.about.questions.length > 0
      ? [{ "@type": "FAQPage", mainEntity: trip.about.questions.map(({ ask, answer }) => ({ "@type": "Question", name: ask, acceptedAnswer: { "@type": "Answer", text: answer } })) }]
      : []),
  ];
}
