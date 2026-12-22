"use client";

import { TripMap, type Pin } from "@/components/explore/trip-map";

/** One stop on the map. */
export function StopMap({ pins }: { pins: Pin[] }) {
  return (
    <div className="map">
      <TripMap pins={pins} joined={false} onPick={() => {}} />
    </div>
  );
}
