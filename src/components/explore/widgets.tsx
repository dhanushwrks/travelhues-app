"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { AppButton } from "@/components/explore/actions";
import { Face, Picture } from "@/components/explore/picture";
import { count } from "@/components/explore/pieces";
import { Chips } from "@/components/explore/trip-grid";
import { TripMap } from "@/components/explore/trip-map";
import { SampleBadge } from "@/components/sample-badge";
import { fixedStops, mapOf } from "@/lib/explore/pins";
import { planPitch } from "@/lib/explore/pitches";
import type { ExploreCreator, Roads, Trip, TripCard } from "@/lib/explore/types";

export type TourTrip = Pick<Trip, "slug" | "title" | "who" | "days" | "destination" | "about"> & { by: string; roads?: Roads; centres: Record<string, [number, number]> };

/** A trip that plays on the map, day by day. */
export function Tour({ trips }: { trips: TourTrip[] }) {
  const [name, setName] = useState(trips[0].destination);
  const [day, setDay] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState("");
  const trip = trips.find((item) => item.destination === name) ?? trips[0];
  const last = trip.days.length;
  const today = trip.days[day - 1];
  const view = useMemo(() => mapOf(trip, trip.centres, trip.roads, day), [trip, day]);
  const running = playing && day < last;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setDay(day + 1), 4200);
    return () => clearTimeout(timer);
  }, [running, day]);

  function go(next: number) {
    setPlaying(false);
    setActive("");
    setDay(next);
  }

  function toggle() {
    if (running) return setPlaying(false);
    setActive("");
    setDay(day >= last ? 1 : day + 1);
    setPlaying(true);
  }

  return (
    <>
      <div className="top">
        <h2>Watch a trip unfold</h2>
        <Chips
          label="Trip to play"
          options={trips.map((item) => item.destination)}
          value={trip.destination}
          onPick={(next) => {
            setName(next);
            go(0);
          }}
        />
      </div>
      <div className="tour">
        <div className="tell">
          <div className="bar" role="group" aria-label="Days">
            {trip.days.map((item, index) => (
              <button key={index} type="button" className={index < day ? "done" : ""} aria-label={`Day ${index + 1}, ${item.title}`} aria-current={index + 1 === day ? "step" : undefined} onClick={() => go(index + 1)} />
            ))}
          </div>
          {today ? (
            <div key={`${trip.slug}-${day}`}>
              <p className="note">
                Day {day} of {last}, {today.place}
              </p>
              <h3>{today.title}</h3>
              <p>{today.text || `${today.summary}.`}</p>
              <ol>
                {fixedStops(today).map((stop, index) => (
                  <li key={index} className={stop.locked ? "later" : undefined}>
                    <span className="num">{index + 1}</span>
                    <span>
                      <b>{stop.locked ? "In the app" : stop.name}</b>
                      {stop.time ? <time>{stop.time}</time> : null}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div key={trip.slug}>
              <p className="note">
                {count(last, "day")}
                {trip.who ? `, ${trip.who.toLowerCase()}` : ""}. By {trip.by}
              </p>
              <h3>{trip.title}</h3>
              <p>{trip.about.text[0]}</p>
            </div>
          )}
          <div className="keys">
            <button type="button" className="b" onClick={toggle}>
              <svg viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
                <path d={running ? "M1 1h4v14H1zM9 1h4v14H9z" : "M1 1l12 7-12 7z"} />
              </svg>
              {running ? "Pause" : day >= last ? "Play again" : "Play the trip"}
            </button>
            <Link className="b w" href={`/itineraries/${trip.slug}`}>
              Open the full trip
            </Link>
          </div>
        </div>
        <div className="map">
          <TripMap {...view} active={active} onPick={(id) => (id.startsWith("day-") ? go(Number(id.slice(4))) : setActive(id))} />
          {trip.roads ? <small>Routes © OpenStreetMap contributors</small> : null}
        </div>
      </div>
    </>
  );
}

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Which trips are at their best in a month. */
export function Calendar({ trips, thisMonth }: { trips: TripCard[]; thisMonth: number }) {
  const [month, setMonth] = useState(thisMonth);
  const hits = trips.filter((trip) => trip.months.includes(month)).length;
  return (
    <>
      <div className="top">
        <h2>When can you get away?</h2>
        <p aria-live="polite">
          {count(hits, "trip")} {hits === 1 ? "is at its" : "are at their"} best in {months[month - 1]}
        </p>
      </div>
      <div className="cal">
        <div className="row">
          <span className="note">Tap a month</span>
          <div className="m12">
            {months.map((name, index) => (
              <button key={name} type="button" aria-label={name} aria-pressed={index + 1 === month} onClick={() => setMonth(index + 1)}>
                {name.slice(0, 1)}
                <span className="wide">{name.slice(1, 3)}</span>
              </button>
            ))}
          </div>
        </div>
        {trips.map((trip) => (
          <Link key={trip.slug} className={trip.months.includes(month) ? "row now" : "row"} href={`/itineraries/${trip.slug}`}>
            <b>{trip.title}</b>
            <span className="m12" role="img" aria-label={`Best in ${trip.months.map((item) => months[item - 1]).join(", ")}`}>
              {months.map((name, index) => {
                const good = (at: number) => trip.months.includes(at);
                const here = index + 1;
                const look = [good(here) && "y", good(here) && !good(here - 1) && "s", good(here) && !good(here + 1) && "e", here === month && "now"];
                return <i key={name} className={look.filter(Boolean).join(" ")} />;
              })}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}

/** Pick a creator, read about them, and tick off what they pack. */
export function Meet({ people }: { people: { creator: ExploreCreator; trips: { slug: string; title: string }[] }[] }) {
  const [username, setUsername] = useState(people[0].creator.username);
  const [packed, setPacked] = useState<Record<string, boolean>>({});
  const { creator, trips } = people.find((person) => person.creator.username === username) ?? people[0];
  const ready = creator.packs.filter((item) => packed[`${username} ${item.name}`]).length;
  return (
    <>
      <div className="faces" role="group" aria-label="Creators">
        {people.map((person) => (
          <button key={person.creator.username} type="button" aria-pressed={person.creator.username === username} aria-label={person.creator.name} onClick={() => setUsername(person.creator.username)}>
            <Face src={person.creator.face} name={person.creator.name} />
          </button>
        ))}
      </div>
      <div className="meet">
        <div>
          <h3>{creator.name}</h3>
          <p className="note">{creator.headline}</p>
          <p>{creator.bio}</p>
          <p>
            <SampleBadge username={username} />
          </p>
          <div className="led">
            {trips.map((trip) => (
              <Link key={trip.slug} href={`/itineraries/${trip.slug}`}>
                {trip.title}
              </Link>
            ))}
          </div>
          <div className="act">
            <Link className="b" href={`/creators/${username}`}>
              Visit {creator.first}’s storefront
            </Link>
          </div>
        </div>
        {creator.packs.length > 0 ? (
          <div className="bag">
            <h4>What {creator.first} never leaves without</h4>
            {creator.packs.map((item) => {
              const key = `${username} ${item.name}`;
              return (
                <label key={key}>
                  <input type="checkbox" checked={packed[key] ?? false} onChange={(event) => setPacked({ ...packed, [key]: event.target.checked })} />
                  <span>
                    <b>{item.name}</b>
                    <span>{item.why}</span>
                  </span>
                </label>
              );
            })}
            <p className="note" aria-live="polite">
              {ready === creator.packs.length ? "All packed. Now pick a trip." : `${ready} of ${creator.packs.length} packed`}
            </p>
          </div>
        ) : (
          <div className="shot">
            <Picture src={creator.cover} />
          </div>
        )}
      </div>
    </>
  );
}

export type DraftTrip = { destination: string; first: string; titles: string[] };

/** A first draft from two answers, cut from a creator's trip. */
export function Draft({ trips }: { trips: DraftTrip[] }) {
  const [name, setName] = useState(trips[0].destination);
  const trip = trips.find((item) => item.destination === name) ?? trips[0];
  const most = trip.titles.length;
  const [wanted, setWanted] = useState(most);
  const days = Math.min(wanted, most);
  const titles = days < most ? [...trip.titles.slice(0, days - 1), trip.titles[most - 1]] : trip.titles;
  return (
    <div className="plan draft">
      <div className="in">
        <div>
          <h2>Have your own idea? Plan it from scratch.</h2>
          <p>Say where, when and who is coming. Travelhues drafts each day, keeps your bookings on it and tells you what to do before you fly.</p>
          <div className="mix">
            <label>
              Where
              <select
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setWanted(99);
                }}
              >
                {trips.map((item) => (
                  <option key={item.destination}>{item.destination}</option>
                ))}
              </select>
            </label>
            <label>
              <span>
                How long: <output>{days} days</output>
              </span>
              <input type="range" min={3} max={most} value={days} disabled={most <= 3} style={{ "--at": `${most > 3 ? ((days - 3) / (most - 3)) * 100 : 100}%` } as React.CSSProperties} onChange={(event) => setWanted(Number(event.target.value))} />
            </label>
          </div>
          <AppButton pitch={planPitch}>Plan a trip</AppButton>
        </div>
        <div>
          <p className="note">An example based on {trip.first}’s trip. The app writes one for you.</p>
          <ol className="week">
            {titles.map((title, index) => (
              <li key={`${name}-${title}`} style={{ animationDelay: `${index * 50}ms` }}>
                <b>Day {index + 1}</b>
                {title}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
