import Link from "next/link";

import { AppButton } from "@/components/explore/actions";
import { Face, Picture } from "@/components/explore/picture";
import { SampleBadge } from "@/components/sample-badge";
import { isOurs } from "@/lib/explore/creators";
import { savePitch, takePitch } from "@/lib/explore/pitches";
import type { EntryCard, ExploreCreator, PlaceCard, Question, Trip, TripCard } from "@/lib/explore/types";

export const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function By({ creator }: { creator: TripCard["creator"] }) {
  return (
    <div className="by">
      <Face src={creator.face} name={creator.name} />
      {isOurs(creator) ? <span>By {creator.name}</span> : <Link href={`/creators/${creator.username}`}>{creator.name}</Link>}
    </div>
  );
}

export function Card({ trip }: { trip: TripCard }) {
  return (
    <article className="trip">
      <Picture src={trip.picture} />
      <div>
        <h3>
          <Link href={`/itineraries/${trip.slug}`}>{trip.title}</Link>
        </h3>
        <p className="note">
          {count(trip.days, "day")}
          {trip.who ? `, ${trip.who.toLowerCase()}` : ""}. {trip.style}
        </p>
        <By creator={trip.creator} />
      </div>
    </article>
  );
}

export function Person({ creator, trips }: { creator: ExploreCreator; trips: Trip[] }) {
  const where = [...new Set(trips.map((trip) => trip.destination))].join(" and ");
  return (
    <article className="person">
      <Face src={creator.face} name={creator.name} />
      <h3>
        <Link href={`/creators/${creator.username}`}>{creator.name}</Link>
      </h3>
      <p>{creator.headline}</p>
      <p className="note">
        {count(trips.length, "trip")} in {where}
      </p>
      <SampleBadge username={creator.username} />
    </article>
  );
}

export function Places({ places }: { places: PlaceCard[] }) {
  return (
    <div className="places">
      {places.map((place) => (
        <Link key={place.slug} href={`/places/${place.slug}`}>
          <Picture src={place.picture} />
          <span>
            {place.name}
            <small>{count(place.count, "trip")}</small>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** On a phone, the two things to do with a trip stay within reach of the thumb. */
export function Dock({ trip }: { trip: Trip }) {
  return (
    <div className="dock">
      <AppButton pitch={takePitch(trip)}>Use this trip</AppButton>
      <AppButton pitch={savePitch(trip)} className="b w">
        Save
      </AppButton>
    </div>
  );
}

const longDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Entry rules and what to arrange, with the day we last checked when we have it. */
export function Know({ entry, title = "Know before you go" }: { entry: { cards: EntryCard[]; checkedOn: string }; title?: string }) {
  if (entry.cards.length === 0) return null;
  return (
    <section className="in p">
      <div className="top">
        <h2>{title}</h2>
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
  );
}

export function Questions({ questions }: { questions: Question[] }) {
  return (
    <div className="know two">
      {questions.map(({ ask, answer }) => (
        <details key={ask} open>
          <summary>
            <b>{ask}</b>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Facts for search engines. "<" is escaped so that no text can close the script. */
export function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}
