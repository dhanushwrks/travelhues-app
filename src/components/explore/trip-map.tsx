"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";

import { loadGoogleMaps, quietMapOptions } from "@/lib/explore/google-maps";

export type Pin = { id: string; label: string; name: string; sub: string; lat: number; lng: number; showName?: boolean; locked?: boolean };

export type Point = google.maps.LatLngLiteral;
export type Line = { path: Point[]; byRoad: boolean };

export const red = "#c8321f";
export const blue = "#2b7fb8";

// Loaded on the first tap: Google counts every 3D map that opens.
const TripMap3D = dynamic(() => import("@/components/explore/trip-map-3d").then((file) => file.TripMap3D), { ssr: false });

const noLines: Line[] = [];

const parse = (road: string): Point[] =>
  road.split(" ").map((pair) => {
    const [lng, lat] = pair.split(",").map(Number);
    return { lat, lng };
  });

/** A gentle bend for boats, trains, flights and walks, whose real path we do not have. */
function bend(from: Point, to: Point): Point[] {
  const mid = { lat: (from.lat + to.lat) / 2 + (to.lng - from.lng) * 0.18, lng: (from.lng + to.lng) / 2 - (to.lat - from.lat) * 0.18 };
  return Array.from({ length: 25 }, (_, step) => {
    const t = step / 24;
    const at = (a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t ** 2 * c;
    return { lat: at(from.lat, mid.lat, to.lat), lng: at(from.lng, mid.lng, to.lng) };
  });
}

const asked = new Map<string, Promise<Line[]>>();

/** Roads for a creator's own trip: we have only the stops, so Google finds the way. Asked once per day of a trip. */
function findRoads(pins: Pin[]): Promise<Line[]> {
  const key = pins.map((pin) => `${pin.lat},${pin.lng}`).join("|");
  const known = asked.get(key);
  if (known) return known;
  const point = ({ lat, lng }: Pin) => ({ lat, lng });
  const answer = (async () => {
    try {
      const routes = (await google.maps.importLibrary("routes")) as google.maps.RoutesLibrary;
      const result = await new routes.DirectionsService().route({
        origin: point(pins[0]),
        destination: point(pins[pins.length - 1]),
        waypoints: pins.slice(1, -1).map((pin) => ({ location: point(pin), stopover: true })),
        travelMode: routes.TravelMode.DRIVING,
      });
      const path = result.routes[0]?.overview_path.map((at) => at.toJSON()) ?? [];
      if (path.length > 1) return [{ path, byRoad: true }];
    } catch {
      // No road between them, or no answer: draw the plain line below.
    }
    return pins.slice(1).map((pin, index) => ({ path: bend(point(pins[index]), point(pin)), byRoad: false }));
  })();
  asked.set(key, answer);
  return answer;
}

/** A button on the map, so a pin works with a keyboard and a screen reader. */
function addPin(map: google.maps.Map, pin: Pin, onPick: (id: string) => void) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "pin";
  button.setAttribute("aria-label", [pin.name, pin.sub].filter(Boolean).join(", "));
  button.classList.toggle("shut", Boolean(pin.locked));
  const number = document.createElement("b");
  number.textContent = pin.label;
  const name = document.createElement("i");
  name.textContent = pin.name;
  button.append(number, name);
  button.classList.toggle("named", Boolean(pin.showName));
  button.addEventListener("click", () => onPick(pin.id));
  const position = new google.maps.LatLng(pin.lat, pin.lng);
  const overlay = new google.maps.OverlayView();
  overlay.onAdd = () => {
    google.maps.OverlayView.preventMapHitsAndGesturesFrom(button);
    overlay.getPanes()?.overlayMouseTarget.append(button);
  };
  overlay.draw = () => {
    const at = overlay.getProjection().fromLatLngToDivPixel(position);
    if (at) button.style.transform = `translate(${at.x}px, ${at.y}px)`;
  };
  overlay.onRemove = () => button.remove();
  overlay.setMap(map);
  return { id: pin.id, button, position, remove: () => overlay.setMap(null) };
}

/** The ways between the pins. They are asked from Google only once `ready`, and only when we have no roads. */
function useLines(pins: Pin[], roads: string[] | undefined, joined: boolean, ready: boolean) {
  const [answer, setAnswer] = useState<{ pins: Pin[]; lines: Line[] } | null>(null);
  const known = useMemo(() => {
    if (!joined || pins.length < 2) return noLines;
    if (!roads) return null;
    return pins.slice(1).map((pin, index) => {
      const from = { lat: pins[index].lat, lng: pins[index].lng };
      const to = { lat: pin.lat, lng: pin.lng };
      return roads[index] ? { path: [from, ...parse(roads[index]), to], byRoad: true } : { path: bend(from, to), byRoad: false };
    });
  }, [pins, roads, joined]);
  useEffect(() => {
    if (known || !ready) return;
    let gone = false;
    void findRoads(pins).then((lines) => {
      if (!gone) setAnswer({ pins, lines });
    });
    return () => {
      gone = true;
    };
  }, [known, ready, pins]);
  return known ?? (answer?.pins === pins ? answer.lines : noLines);
}

/**
 * Numbered pins joined by the way between them. `roads` holds one path per gap
 * ("" for a way that is not a road). Without `roads`, Google is asked.
 */
export function TripMap({ pins, roads, joined = true, active, onPick }: { pins: Pin[]; roads?: string[]; joined?: boolean; active?: string; onPick: (id: string) => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [failed, setFailed] = useState(false);
  const [depth, setDepth] = useState<"off" | "on" | "hidden" | "failed">("off");
  const lines = useLines(pins, roads, joined, map !== null);
  const placed = useRef<ReturnType<typeof addPin>[]>([]);
  const pick = useRef(onPick);
  useEffect(() => {
    pick.current = onPick;
  }, [onPick]);

  // Load Google Maps only when someone gets near the map.
  useEffect(() => {
    const box = holder.current;
    if (!box) return;
    let gone = false;
    const fail = () => {
      if (!gone) setFailed(true);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        (window as Window & { gm_authFailure?: () => void }).gm_authFailure = fail;
        loadGoogleMaps()
          .then(() => {
            if (!gone) setMap(new google.maps.Map(box, quietMapOptions({ center: { lat: 20, lng: 95 }, zoom: 4, gestureHandling: "cooperative" })));
          })
          .catch(fail);
      },
      { rootMargin: "300px" },
    );
    seen.observe(box);
    return () => {
      gone = true;
      seen.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!map) return;
    placed.current = pins.map((pin) => addPin(map, pin, (id) => pick.current(id)));
    const bounds = new google.maps.LatLngBounds();
    for (const pin of pins) bounds.extend(pin);
    if (pins.length === 1) {
      map.setCenter(bounds.getCenter());
      map.setZoom(13);
    } else if (pins.length > 1) {
      // On a small map, keep the pins clear of the note above and the button below.
      map.fitBounds(bounds, map.getDiv().clientHeight < 320 ? { top: 58, bottom: 84, left: 36, right: 36 } : 72);
    }
    return () => {
      for (const pin of placed.current) pin.remove();
      placed.current = [];
    };
  }, [map, pins]);

  useEffect(() => {
    if (!map) return;
    const drawn = lines.flatMap(({ path, byRoad }) =>
      ([["#ffffff", 9], [byRoad ? red : blue, 5]] as const).map(([strokeColor, strokeWeight]) => new google.maps.Polyline({ map, path, strokeColor, strokeWeight, clickable: false })),
    );
    return () => {
      for (const line of drawn) line.setMap(null);
    };
  }, [map, lines]);

  useEffect(() => {
    for (const pin of placed.current) {
      const on = pin.id === active;
      pin.button.classList.toggle("on", on);
      if (on && map && !map.getBounds()?.contains(pin.position)) map.panTo(pin.position);
    }
  }, [active, map, pins]);

  return (
    <>
      <div ref={holder} className="canvas" inert={depth === "on"} />
      {depth === "on" || depth === "hidden" ? (
        <TripMap3D pins={pins} lines={lines} active={active} hidden={depth === "hidden"} onPick={onPick} onFail={() => setDepth("failed")} />
      ) : null}
      {map && !failed && pins.length > 0 ? (
        <div className="depth">
          {depth === "failed" ? (
            <p role="status">3D is not available on this device.</p>
          ) : (
            <button type="button" aria-pressed={depth === "on"} onClick={() => setDepth(depth === "on" ? "hidden" : "on")}>
              {depth === "on" ? "Flat map" : "See it in 3D"}
            </button>
          )}
        </div>
      ) : null}
      {failed ? <p className="no-map">The map is not loading right now. The stops are listed next to it.</p> : null}
    </>
  );
}
