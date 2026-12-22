"use client";

import Link from "next/link";
import { useState } from "react";

import { AppButton } from "@/components/explore/actions";
import { Card } from "@/components/explore/pieces";
import { explorePitch } from "@/lib/explore/pitches";
import type { TripCard } from "@/lib/explore/types";

const groups = ["Everyone", "Couple", "Family", "Friends"];

export function TripGrid({ trips, limit, heading }: { trips: TripCard[]; limit?: number; heading: React.ReactNode }) {
  const [land, setLand] = useState("Anywhere");
  const [who, setWho] = useState("Everyone");
  const lands = ["Anywhere", ...new Set(trips.map((trip) => trip.destination))];
  const hits = trips.filter((trip) => (land === "Anywhere" || trip.destination === land) && (who === "Everyone" || trip.who === who));
  const shown = limit ? hits.slice(0, limit) : hits;
  return (
    <>
      <div className="top">
        {heading}
        <div className="segs">
          <Chips label="Destination" options={lands} value={land} onPick={setLand} />
          <Chips label="Who is going" options={groups} value={who} onPick={setWho} />
        </div>
      </div>
      <div className="grid">
        {shown.map((trip) => (
          <Card key={trip.slug} trip={trip} />
        ))}
        <div className="trip rest">
          <h3>{hits.length > 0 ? "More trips are waiting in the app" : "No trips like that here yet"}</h3>
          <p>Save the ones you like and change any day.</p>
          <AppButton pitch={explorePitch}>Start exploring</AppButton>
        </div>
      </div>
      {hits.length > shown.length ? (
        <p className="more">
          <Link className="b w" href="/itineraries">
            See all {trips.length} trips
          </Link>
        </p>
      ) : null}
    </>
  );
}

export function Chips({ label, options, value, onPick }: { label: string; options: string[]; value: string; onPick: (option: string) => void }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === value} onClick={() => onPick(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}
