"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { activityOffer, AppButton, stayOffer, useActions, type Pitch } from "@/components/explore/actions";
import { Face } from "@/components/explore/picture";
import { TripMap } from "@/components/explore/trip-map";
import { lockedCount, mapOf } from "@/lib/explore/pins";
import { unlockPitch } from "@/lib/explore/pitches";
import type { ExploreStop, Roads, Trip } from "@/lib/explore/types";
import { disclosure } from "@/lib/site";

/** The map with the days next to it. Every day is in the page, so search engines read all of them. */
export function TripView({ trip, roads, centres, take }: { trip: Trip; roads?: Roads; centres: Record<string, [number, number]>; take: Pitch }) {
  const { ask } = useActions();
  const [day, setDay] = useState(0);
  const [active, setActive] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const days = useRef<HTMLDivElement>(null);
  const view = useMemo(() => mapOf(trip, centres, roads, day), [trip, centres, roads, day]);

  // The details page of a stop links back to its day.
  useEffect(() => {
    const wanted = Number(/^#day-(\d+)$/.exec(location.hash)?.[1]);
    if (!wanted || wanted > trip.days.length) return;
    const frame = requestAnimationFrame(() => setDay(wanted));
    return () => cancelAnimationFrame(frame);
  }, [trip]);

  function go(next: number) {
    setDay(next);
    setActive("");
    const button = strip.current?.children[next] as HTMLElement | undefined;
    strip.current?.scrollTo({ left: (button?.offsetLeft ?? 0) - 60, behavior: "smooth" });
    // From the bottom of a long day, go back to where the next one starts.
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ behavior: "instant" });
  }

  function pick(id: string) {
    if (id.startsWith("day-")) return go(Number(id.slice(4)));
    if (view.pins.find((pin) => pin.id === id)?.locked) return ask(unlockPitch(trip, day));
    setActive(id);
    days.current?.querySelector(`[data-day="${day}"] [data-stop="${id}"]`)?.scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <div>
      <div ref={top} className="view-top" />
      <div className="sticky">
        <div className="in">
          <div className="days-strip" role="group" aria-label="Choose a day" ref={strip}>
            {["Overview", ...trip.days.map((_, index) => `Day ${index + 1}`)].map((label, index) => (
              <button key={label} type="button" aria-pressed={day === index} onClick={() => go(index)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="in view">
        <div className="map">
          <TripMap {...view} active={active} onPick={pick} />
          <small>
            <span>Red: by road. Blue: train, boat, walk or flight. </span>
            {roads ? "Routes © OpenStreetMap contributors" : null}
          </small>
        </div>
        <div className="days" ref={days}>
          <div hidden={day !== 0}>
            <h2>Your {trip.days.length} days</h2>
            <ol className="all">
              {trip.days.map((item, index) => (
                <li key={index}>
                  <button type="button" onClick={() => go(index + 1)}>
                    <span className="num">{index + 1}</span>
                    <span>
                      <b>{item.title}</b>
                      {item.place}. {item.summary}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="own">
              <div className="by">
                <Face src={trip.creator.face} name={trip.creator.name} />
                <Link href={`/creators/${trip.creator.username}`}>{trip.creator.name}</Link>
              </div>
              <p>{trip.creator.bio}</p>
              <Link className="b w s" href={`/creators/${trip.creator.username}`}>
                Visit {trip.creator.first}’s storefront
              </Link>
            </div>
          </div>
          {trip.days.map((item, index) => (
            <div key={index} hidden={day !== index + 1} data-day={index + 1}>
              <p className="note">
                Day {index + 1} of {trip.days.length}, {item.place}
              </p>
              <h2>{item.title}</h2>
              <p>{item.text || `${item.summary}.`}</p>
              <Stops stops={item.stops} place={item.place} trip={trip} unlock={unlockPitch(trip, index + 1)} active={active} onPick={setActive} />
              {lockedCount(item) > 0 ? (
                <AppButton pitch={unlockPitch(trip, index + 1)} className="b more">
                  {`Unlock ${lockedCount(item)} more ${lockedCount(item) === 1 ? "stop" : "stops"} in the app`}
                </AppButton>
              ) : null}
              {item.stay ? <Tonight stay={item.stay} place={item.place} destination={trip.destination} /> : null}
              {item.stay || item.stops.some((stop) => stop.book) ? <p className="note small">Times are suggestions. {disclosure}</p> : null}
              <div className="step">
                <button type="button" className="b w" onClick={() => go(index)}>
                  {index === 0 ? "Overview" : `Day ${index}`}
                </button>
                {index + 1 < trip.days.length ? (
                  <button type="button" className="b" onClick={() => go(index + 2)}>
                    Day {index + 2}: {trip.days[index + 1].title}
                  </button>
                ) : (
                  <AppButton pitch={take}>Use this trip</AppButton>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const Lock = () => (
  <svg className="lock" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="2" y="9" width="16" height="11" rx="3" fill="currentColor" stroke="none" />
    <path d="M6 9V6a4 4 0 0 1 8 0v3" />
  </svg>
);

function Tonight({ stay, place, destination }: { stay: string; place: string; destination: string }) {
  const { book } = useActions();
  return (
    <p className="sleep">
      <span>Tonight</span>
      <b>{stay}</b>
      <button type="button" className="b w s" onClick={() => book(stayOffer({ place, destination }))}>
        See stays
      </button>
    </p>
  );
}

function Stops({ stops, place, trip, unlock, active, onPick }: { stops: ExploreStop[]; place: string; trip: Trip; unlock: Pitch; active: string; onPick: (id: string) => void }) {
  const { ask, book } = useActions();
  const fixed = stops.filter((stop) => stop.lat !== undefined);
  return (
    <ol className="stops">
      {stops.flatMap((stop, index) => {
        if (stop.locked) {
          const number = fixed.indexOf(stop);
          return [
            <li key={index} className="shut">
              <button type="button" onClick={() => ask(unlock)} aria-label={`Locked stop${stop.time ? `, ${stop.time}` : ""}. Open it in the app`}>
                <span className="num">{number < 0 ? "" : number + 1}</span>
                <span>
                  <em>
                    {stop.kind}
                    {stop.time ? <time>{stop.time}</time> : null}
                  </em>
                  <i style={{ width: `${46 + ((index * 17) % 34)}%` }} />
                </span>
                <Lock />
              </button>
            </li>,
          ];
        }
        const words = stop.book;
        const button = words ? (
          <button type="button" className="b w s book" onClick={() => book(activityOffer({ words, place, destination: trip.destination }))}>
            Book now
          </button>
        ) : null;
        const more = (
          <div className="do">
            <Link className="b w s" href={`/itineraries/${trip.slug}/${stop.slug}`}>
              See details
            </Link>
            {button}
          </div>
        );
        const body = (
          <span>
            <em>
              {stop.kind}
              {stop.time ? <time>{stop.time}</time> : null}
            </em>
            <b>{stop.name}</b>
            {stop.note}
          </span>
        );
        if (stop.lat === undefined) {
          return [
            <li key={index} className="tip">
              <span className="num none0" />
              {body}
              {more}
            </li>,
          ];
        }
        const number = fixed.indexOf(stop);
        const id = `stop-${number}`;
        return [
          ...(stop.hop
            ? [
                <li key={`${index}-hop`} className="hop">
                  {stop.hop}
                </li>,
              ]
            : []),
          <li key={index} className={active === id ? "stop on" : "stop"} data-stop={id}>
            <button type="button" onClick={() => onPick(id)}>
              <span className="num">{number + 1}</span>
              {body}
            </button>
            {more}
          </li>,
        ];
      })}
    </ol>
  );
}
