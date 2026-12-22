import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppButton } from "@/components/explore/actions";
import { Face, Picture } from "@/components/explore/picture";
import { Card } from "@/components/explore/pieces";
import { ExploreShell } from "@/components/explore/shell";
import { SampleBadge } from "@/components/sample-badge";
import { loadExploreCreators, loadServices, tripCard } from "@/lib/explore/load";
import { followPitch, helpPitch, packPitch } from "@/lib/explore/pitches";
import { placeSlug } from "@/lib/explore/places";
import { isSampleCreator } from "@/lib/sample-creators";

type Props = { params: Promise<{ username: string }> };

const find = async (username: string) => (await loadExploreCreators()).find(({ creator }) => creator.username === username);

const help: Record<string, { title: string; text: (first: string) => string; button: string }> = {
  dm: { title: "Priority message", text: (first) => `Ask one question and ${first} answers by an agreed time, or you get your money back.`, button: "Ask a question" },
  call: { title: "Video call", text: () => "Go through your plan together, at a time that suits you both.", button: "Book a call" },
  custom_plan: { title: "A plan made for you", text: (first) => `Share your dates and who is coming. ${first} writes the days.`, button: "Ask for a plan" },
  plan_review: { title: "A second look at your plan", text: (first) => `Send the plan you have. ${first} tells you what to change.`, button: "Ask for a review" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find((await params).username);
  if (!found) return {};
  const { creator } = found;
  return {
    title: `${creator.name}, trips and itineraries`,
    description: `${creator.headline}. ${creator.bio}`,
    alternates: { canonical: `/creators/${creator.username}` },
    // People search for people. A made-up one should not be found.
    ...(isSampleCreator(creator.username) ? { robots: { index: false } } : {}),
  };
}

export default async function CreatorPage({ params }: Props) {
  const { username } = await params;
  const [found, services] = await Promise.all([find(username), loadServices(username)]);
  if (!found) notFound();
  const { creator, trips } = found;
  const places = [...new Set(trips.flatMap((trip) => trip.route.map(({ place }) => place)))];
  const offers = services.flatMap((kind) => (help[kind] ? [help[kind]] : []));
  return (
    <ExploreShell>
      <div className="in">
        <Link className="back" href="/#creators">
          Back to creators
        </Link>
        <div className="cover">
          <Picture src={creator.cover} eager />
        </div>
        <div className="shop">
          <Face src={creator.face} name={creator.name} />
          <div>
            <h1>{creator.name}</h1>
            <p>{creator.headline}</p>
          </div>
          <AppButton pitch={followPitch(creator, trips)}>Follow</AppButton>
        </div>
        <p className="bio">{creator.bio}</p>
        <p className="badge">
          <SampleBadge username={username} />
        </p>
      </div>
      <section className="p in">
        <div className="top">
          <h2>{creator.first}’s trips</h2>
          <div className="seg">
            {places.map((place) => (
              <Link key={place} className="b w s" href={`/places/${placeSlug(place)}`}>
                {place}
              </Link>
            ))}
          </div>
        </div>
        <div className="grid">
          {trips.map((trip) => (
            <Card key={trip.slug} trip={tripCard(trip)} />
          ))}
        </div>
      </section>
      {offers.length > 0 ? (
        <section className="p in">
          <div className="top">
            <h2>Get help from {creator.first}</h2>
          </div>
          <ul className="ask">
            {offers.map((offer) => (
              <li key={offer.title}>
                <h3>{offer.title}</h3>
                <p>{offer.text(creator.first)}</p>
                <AppButton pitch={helpPitch(creator)} className="b w s">
                  {offer.button}
                </AppButton>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {creator.packs.length > 0 ? (
        <section className="p in">
          <div className="top">
            <h2>What {creator.first} packs</h2>
          </div>
          <ul className="picks">
            {creator.packs.map((item) => (
              <li key={item.name}>
                <div>
                  {item.name}
                  <span>{item.why}</span>
                </div>
                <AppButton pitch={packPitch(creator)} className="b w s">
                  See it
                </AppButton>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <div className="end" />
    </ExploreShell>
  );
}
