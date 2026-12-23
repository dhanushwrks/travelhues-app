import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";

import { AppButton } from "@/components/explore/actions";
import { BookButton } from "@/components/explore/book-button";
import { Picture } from "@/components/explore/picture";
import { By, count, Dock, StructuredData } from "@/components/explore/pieces";
import { ExploreShell } from "@/components/explore/shell";
import { StopMap } from "@/components/explore/stop-map";
import { SampleBadge } from "@/components/sample-badge";
import { centresOf, loadTrip, loadTrips, tripPicture } from "@/lib/explore/load";
import { lockedCount, openStop } from "@/lib/explore/pins";
import { unlockPitch } from "@/lib/explore/pitches";
import { drawingOf } from "@/lib/explore/places";
import { isSight, share, sights } from "@/lib/explore/seo";
import { stopNotes } from "@/lib/explore/stop-notes";
import { disclosure, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string; stop: string }> };

const find = cache(async (slug: string, stopSlug: string) => {
  const trip = await loadTrip(slug);
  const index = trip?.days.findIndex((day) => openStop(day)?.slug === stopSlug) ?? -1;
  if (!trip || index < 0) return null;
  const day = trip.days[index];
  const stop = openStop(day)!;
  const notes = stopNotes[`${trip.slug}/${index + 1}`];
  return { trip, day, stop, number: index + 1, about: notes?.about ?? stop.details ?? [stop.note], tips: notes?.tips ?? [] };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, stop: stopSlug } = await params;
  const found = await find(slug, stopSlug);
  if (!found) notFound();
  const { trip, day, stop, about } = found;
  const title = `${stop.name}, ${day.place}: what to know`;
  const text = about.join(" ");
  const description = text.length <= 155 ? text : `${text.slice(0, text.lastIndexOf(" ", 154))}…`;
  const url = `/itineraries/${trip.slug}/${stop.slug}`;
  // Two trips can stop at the same sight. Search engines get the first page.
  const canonical = trip.unlisted ? url : (sights(await loadTrips()).get(`${stop.name}, ${day.place}`)?.path ?? url);
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { ...share, title, description, type: "article", url },
    ...(trip.unlisted || !isSight(stop) ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function StopPage({ params }: Props) {
  const { slug, stop: stopSlug } = await params;
  const found = await find(slug, stopSlug);
  if (!found) notFound();
  const { trip, day, stop, number, about, tips } = found;
  const drawing = drawingOf(day.place);
  const picture = stop.photo ?? (drawing ? `/explore/${drawing}.svg` : tripPicture(trip));
  const [lat, lng] = stop.lat !== undefined && stop.lng !== undefined ? [stop.lat, stop.lng] : centresOf(trip)[day.place];
  const exact = stop.lat !== undefined;
  const rest = lockedCount(day);
  const others = trip.days.flatMap((other, index) => {
    const open = openStop(other);
    return open && index + 1 !== number ? [{ day: index + 1, place: other.place, stop: open }] : [];
  });
  const back = `/itineraries/${trip.slug}`;
  return (
    <ExploreShell>
      <StructuredData
        data={{
          "@graph": [
            ...(exact && ["See", "Do", "Eat", "Shop"].includes(stop.kind)
              ? [{ "@type": "Place", name: stop.name, description: about.join(" "), url: `${siteUrl}${back}/${stop.slug}`, geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng } }]
              : []),
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                ["Trips", "/itineraries"],
                [trip.title, back],
                [stop.name, `${back}/${stop.slug}`],
              ].map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: `${siteUrl}${path}` })),
            },
          ],
        }}
      />
      <div className="in spot">
        <Link className="back" href={`${back}#day-${number}`}>
          Back to day {number}
        </Link>
        <h1>{stop.name}</h1>
        <div className="facts">
          <By creator={trip.creator} />
          <SampleBadge username={trip.creator.username} />
          <span>{day.place}</span>
          <span>
            Day {number} of {trip.title}
          </span>
        </div>
        <div className="spot-grid">
          <div className="cover">
            <Picture src={picture} eager />
          </div>
          <StopMap pins={[{ id: "stop", label: exact ? "1" : "", name: exact ? stop.name : day.place, sub: day.place, lat, lng, showName: true }]} />
          <div className="spot-say">
            <h2>About this stop</h2>
            {about.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {tips.length > 0 ? (
              <>
                <h2>Good to know</h2>
                <ul className="tips">
                  {tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
          <aside className="spot-side">
            <dl>
              {[
                ["When", stop.time],
                ["Getting there", stop.hop],
                ["In short", about.includes(stop.note) ? "" : stop.note],
                ["Tonight", day.stay],
              ].map(([name, value]) =>
                value ? (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ) : null,
              )}
            </dl>
            {stop.book ? (
              <>
                <BookButton words={stop.book} place={day.place} destination={trip.destination} />
                <p className="note small">{disclosure}</p>
              </>
            ) : null}
            {rest > 0 ? (
              <div className="next">
                <b>{count(rest, "more stop")} on day {number}</b>
                <p>See where the day goes next, with times and the way between them.</p>
                <AppButton pitch={unlockPitch(trip, number)}>Unlock in the app</AppButton>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
      {others.length > 0 ? (
        <section className="in p">
          <div className="top">
            <h2>More from this trip</h2>
          </div>
          <ol className="firsts">
            {others.map((other) => (
              <li key={other.day}>
                <Link href={`${back}/${other.stop.slug}`}>
                  <small>
                    Day {other.day}, {other.place}
                  </small>
                  {other.stop.name}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      <Dock trip={trip} />
    </ExploreShell>
  );
}
