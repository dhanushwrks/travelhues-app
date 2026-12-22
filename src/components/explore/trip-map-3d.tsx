"use client";

import { useEffect, useRef, useState } from "react";

import { blue, red, type Line, type Pin, type Point } from "@/components/explore/trip-map";

type Placed = { pin: Pin; marker: google.maps.maps3d.Marker3DInteractiveElement; paint: (on: boolean) => void };

const black = "#191b18";
const sand = "#e4dfd6";
const metresPerDegree = 111_320;

/** A camera that has every point in view, leaning over when close and more from above when the trip is long. */
function cameraFor(points: Point[], box: HTMLElement): google.maps.maps3d.CameraOptions {
  const lats = points.map((point) => point.lat);
  const lngs = points.map((point) => point.lng);
  const [south, north, west, east] = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)];
  const lat = (south + north) / 2;
  const high = (north - south) * metresPerDegree;
  const wide = (east - west) * metresPerDegree * Math.cos((lat * Math.PI) / 180);
  const shape = box.clientWidth / Math.max(box.clientHeight, 1);
  const range = Math.max(high, wide / shape, 900) * 2.3;
  return { center: { lat, lng: (west + east) / 2, altitude: 0 }, range, tilt: range > 400_000 ? 20 : range > 60_000 ? 42 : 58, heading: 0 };
}

const flight = (millis: number) => (matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : millis);

/** The same pins and ways as the flat map, on Google's 3D world. */
export function TripMap3D({ pins, lines, active, hidden, onPick, onFail }: { pins: Pin[]; lines: Line[]; active?: string; hidden: boolean; onPick: (id: string) => void; onFail: () => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.maps3d.Map3DElement | null>(null);
  const placed = useRef<Placed[]>([]);
  const first = useRef(pins);
  const calls = useRef({ onPick, onFail });
  useEffect(() => {
    calls.current = { onPick, onFail };
  }, [onPick, onFail]);

  useEffect(() => {
    const box = holder.current;
    if (!box) return;
    let made: google.maps.maps3d.Map3DElement | undefined;
    let gone = false;
    const fail = () => {
      if (!gone) calls.current.onFail();
    };
    void (async () => {
      try {
        if (!document.createElement("canvas").getContext("webgl2")) return fail();
        const [{ Map3DElement }] = await Promise.all([google.maps.importLibrary("maps3d") as Promise<google.maps.Maps3DLibrary>, google.maps.importLibrary("marker")]);
        if (gone) return;
        made = new Map3DElement({
          ...cameraFor(first.current, box),
          mode: "SATELLITE",
          gestureHandling: "COOPERATIVE",
          defaultUIHidden: box.clientWidth < 600,
          description: "3D map of the trip",
        });
        made.addEventListener("gmp-error", fail);
        box.append(made);
        setMap(made);
      } catch {
        fail();
      }
    })();
    return () => {
      gone = true;
      made?.remove();
    };
  }, []);

  useEffect(() => {
    if (!map) return;
    placed.current = pins.map((pin) => {
      const face = new google.maps.marker.PinElement({ background: pin.locked ? sand : black, borderColor: pin.locked ? black : "#ffffff", glyphColor: pin.locked ? black : "#ffffff", glyphText: pin.label || "•", scale: 1.3 });
      const marker = new google.maps.maps3d.Marker3DInteractiveElement({
        position: { lat: pin.lat, lng: pin.lng, altitude: 0 },
        altitudeMode: "RELATIVE_TO_MESH",
        title: [pin.name, pin.sub].filter(Boolean).join(", "),
        drawsWhenOccluded: true,
        sizePreserved: true,
      });
      marker.append(face);
      marker.addEventListener("gmp-click", () => calls.current.onPick(pin.id));
      map.append(marker);
      const paint = (on: boolean) => {
        face.background = on ? red : pin.locked ? sand : black;
        // As on the flat map, stops are named when picked, so names do not pile up.
        marker.label = on || pin.showName ? pin.name : null;
      };
      return { pin, marker, paint };
    });
    if (pins !== first.current && holder.current) {
      map.flyCameraTo({ endCamera: cameraFor(pins, holder.current), durationMillis: flight(1800) });
    }
    first.current = pins;
    return () => {
      for (const { marker } of placed.current) marker.remove();
      placed.current = [];
    };
  }, [map, pins]);

  useEffect(() => {
    if (!map) return;
    const drawn = lines.map(
      ({ path, byRoad }) => new google.maps.maps3d.Polyline3DElement({ path, strokeColor: byRoad ? red : blue, outerColor: "#ffffff", strokeWidth: 9, outerWidth: 0.4, drawsOccludedSegments: true }),
    );
    map.append(...drawn);
    return () => {
      for (const line of drawn) line.remove();
    };
  }, [map, lines]);

  useEffect(() => {
    for (const { pin, paint } of placed.current) {
      const on = pin.id === active;
      paint(on);
      if (on) map?.flyCameraTo({ endCamera: { center: { lat: pin.lat, lng: pin.lng, altitude: 0 }, range: 1800, tilt: 62, heading: 20 }, durationMillis: flight(2200) });
    }
  }, [active, map, pins]);

  return <div ref={holder} className={hidden ? "canvas away" : "canvas"} inert={hidden} />;
}
