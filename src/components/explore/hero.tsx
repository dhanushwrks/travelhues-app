"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { AppButton } from "@/components/explore/actions";
import { Picture } from "@/components/explore/picture";
import { count } from "@/components/explore/pieces";
import { explorePitch, planPitch } from "@/lib/explore/pitches";
import type { PlaceCard } from "@/lib/explore/types";

/** The sky behind each destination that has its own scenery. */
const skies: Record<string, [string, string]> = {
  Thailand: ["#ee9f80", "#fbe0bd"],
  Japan: ["#e9a0a0", "#fbdcc4"],
  Vietnam: ["#f4b76d", "#fdebc6"],
  Bali: ["#bfe0df", "#f7ecd2"],
  Kerala: ["#f4b76d", "#fdebc6"],
};

const anyOf = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

type Scene = { src: string; key: number };

export type SearchPlace = PlaceCard & { creators: string };

export function Hero({ places }: { places: SearchPlace[] }) {
  const [there, setThere] = useState("");
  const [scenes, setScenes] = useState<Scene[]>([{ src: "/explore/hero.svg", key: 0 }]);
  const [still, setStill] = useState(false);
  const stops = places.filter((place) => skies[place.name]);
  const place = stops.find((item) => item.name === there);
  const sky = skies[there];

  function visit(name: string) {
    setThere(name);
    const src = name ? `/explore/hero-${name.toLowerCase()}.svg` : "/explore/hero.svg";
    // Keep the scene we leave underneath, so it can fade while the new one arrives.
    setScenes((now) => [now[now.length - 1], { src, key: now[now.length - 1].key + 1 }]);
  }

  function surprise() {
    const others = stops.filter((item) => item.name !== there);
    if (others.length > 0) visit(anyOf(others).name);
  }

  return (
    <div className={there ? "hero set" : "hero"} style={sky ? ({ background: `linear-gradient(${sky[0]}, ${sky[1]} 78%)`, "--haze": sky[1] } as React.CSSProperties) : undefined}>
      {[...scenes].reverse().map((scene, index) => (
        <Picture key={scene.key} src={still ? `${scene.src}#still` : scene.src} eager className={index > 0 ? "scene old" : "scene"} />
      ))}
      <div className="haze" />
      <div className="in">
        <h1>Where do you want to go?</h1>
        <p aria-live="polite">
          {place ? (
            <>
              {place.line} <Link href={`/places/${place.slug}`}>See {place.name} trips</Link>
            </>
          ) : (
            "Find day-by-day trips made by travel creators, and open their storefronts."
          )}
        </p>
        <SearchBox places={places} />
        <div className="go" role="group" aria-label="Look around a destination">
          {stops.map((item) => (
            <button key={item.slug} type="button" aria-pressed={item.name === there} onClick={() => visit(item.name === there ? "" : item.name)}>
              {item.name}
            </button>
          ))}
          <button type="button" className="dice" onClick={surprise}>
            Surprise me
          </button>
        </div>
        <div className="act">
          <AppButton pitch={explorePitch}>Start exploring</AppButton>
          <AppButton pitch={planPitch} className="b w">
            Plan a trip
          </AppButton>
        </div>
      </div>
      <button type="button" className="still" aria-pressed={still} aria-label="Pause the moving picture" onClick={() => setStill(!still)}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d={still ? "M6 3.5v13L16.5 10Z" : "M7 4v12M13 4v12"} fill={still ? "currentColor" : "none"} />
        </svg>
      </button>
    </div>
  );
}

function matches(places: SearchPlace[], text: string) {
  const want = text.trim().toLowerCase();
  if (!want) return places.filter((place) => !place.within);
  const at = (place: SearchPlace) => {
    const index = place.name.toLowerCase().indexOf(want);
    return index < 0 ? 99 : index;
  };
  return places.filter((place) => [place.name, place.within ?? "", place.creators].some((words) => words.toLowerCase().includes(want))).sort((a, b) => at(a) - at(b));
}

function SearchBox({ places }: { places: SearchPlace[] }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(-1);
  const list = matches(places, text).slice(0, 5);
  const showing = open && list.length > 0;

  function onKey(event: React.KeyboardEvent) {
    if (event.key === "Escape") return setOpen(false);
    if ((event.key !== "ArrowDown" && event.key !== "ArrowUp") || list.length === 0) return;
    event.preventDefault();
    setOpen(true);
    setAt(event.key === "ArrowDown" ? (at + 1) % list.length : (at <= 0 ? list.length : at) - 1);
  }

  return (
    <form
      className="find"
      role="search"
      action="/places"
      onSubmit={(event) => {
        event.preventDefault();
        const hit = at >= 0 ? list[at] : text.trim() ? list[0] : undefined;
        if (hit) router.push(`/places/${hit.slug}`);
        else if (text.trim()) router.push(`/places?q=${encodeURIComponent(text.trim())}`);
        else event.currentTarget.querySelector("input")?.focus();
      }}
    >
      <input
        name="q"
        value={text}
        maxLength={60}
        autoComplete="off"
        role="combobox"
        aria-expanded={showing}
        aria-controls="place-list"
        aria-activedescendant={showing && at >= 0 ? `place-${at}` : undefined}
        aria-label="Search a place"
        placeholder="Try Japan, Bali or Krabi"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKey}
        onChange={(event) => {
          setText(event.target.value);
          setAt(-1);
          setOpen(true);
        }}
      />
      <button className="b">Search</button>
      <ul className="sug" id="place-list" role="listbox" aria-label="Places" hidden={!showing}>
        {list.map((place, index) => (
          <li
            key={place.slug}
            id={`place-${index}`}
            role="option"
            aria-selected={index === at}
            onMouseDown={(event) => {
              event.preventDefault();
              router.push(`/places/${place.slug}`);
            }}
          >
            <Picture src={place.picture} />
            <div>
              {place.name}
              <span>{count(place.count, "trip")}</span>
            </div>
          </li>
        ))}
      </ul>
    </form>
  );
}
