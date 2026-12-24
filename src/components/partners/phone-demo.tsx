"use client";

import { useEffect, useRef, useState } from "react";

import { Picture } from "@/components/explore/picture";
import "./phone.css";

const icons = {
  dm: "M4 5h16v11H9l-5 4z",
  call: "M3 7h12v10H3zM15 11l6-3v8l-6-3",
  plan: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
  bag: "M5 8h14l1 12H4zM9 8a3 3 0 0 1 6 0",
  out: "M8 16 17 7M9 7h8v8",
};
type IconName = keyof typeof icons;

const Icon = ({ name }: { name: IconName }) => (
  <svg viewBox="0 0 24 24">
    <path d={icons[name]} />
  </svg>
);

function Row({ icon, title, note, end, tap }: { icon: IconName; title: string; note: string; end: React.ReactNode; tap?: boolean }) {
  return (
    <div className={tap ? "row tap" : "row"}>
      <i className="ic">
        <Icon name={icon} />
      </i>
      <span>
        <b>{title}</b>
        <small>{note}</small>
      </span>
      <strong>{end}</strong>
    </div>
  );
}

function Trip({ art, title, note, price, tap }: { art: string; title: string; note: string; price: string; tap?: boolean }) {
  return (
    <div className={tap ? "card row tap" : "card row"}>
      <Picture src={`/explore/${art}.svg`} eager />
      <span>
        <b>{title}</b>
        <small>{note}</small>
        <em>{price}</em>
      </span>
    </div>
  );
}

const link = <Icon name="out" />;

/** Drawn after the app's creator page (`creator_profile_screen.dart`, `creator_shelves.dart`). Change them together. */
const scenes = [
  {
    name: "You",
    text: "Your photo, your story and links to your channels. The trip you are proudest of comes first.",
    screen: (
      <div className="scroll pan">
        <div className="card">
          <Picture src="/explore/kyoto-wide.svg" className="cov" eager />
          <div className="who">
            <Picture src="/explore/face-mira-sen.svg" eager />
            <small>@mira-sen · From India</small>
            <b className="hl">Courtyards, markets and long meals</b>
            <small>I write about courtyards, markets, and the meal that makes a city stay with you.</small>
            <ul className="tags">
              <li>Food</li>
              <li>Slow travel</li>
              <li>Photography</li>
            </ul>
          </div>
        </div>
        <h4>Start here</h4>
        <Trip art="kyoto" title="Tokyo and Kyoto, first time" note="6 days · Tokyo, Kyoto" price="₹499" />
        <h4>Trips</h4>
        <Trip art="tokyo" title="Tokyo food weekend" note="3 days · Tokyo" price="Free" />
        <Trip art="hoi-an" title="Hoi An slowly" note="4 days · Hoi An, Da Nang" price="₹399" />
      </div>
    ),
  },
  {
    name: "Your trips",
    text: "Day by day plans, free or at a price you choose. Travellers put in their own dates and go.",
    screen: (
      <>
        <div className="scroll">
          <h4>Trips</h4>
          <Trip art="kyoto" title="Tokyo and Kyoto, first time" note="6 days · Tokyo, Kyoto" price="₹499" tap />
          <Trip art="tokyo" title="Tokyo food weekend" note="3 days · Tokyo" price="Free" />
          <Trip art="hoi-an" title="Hoi An slowly" note="4 days · Hoi An, Da Nang" price="₹399" />
          <Trip art="ubud" title="Ubud paths" note="5 days · Ubud, Uluwatu" price="₹349" />
        </div>
        <div className="sheet">
          <b>Tokyo and Kyoto, first time</b>
          <ol>
            <li>
              <em>Day 1</em>Land in Tokyo
            </li>
            <li>
              <em>Day 2</em>Temples and Shibuya
            </li>
            <li>
              <em>Day 3</em>Bullet train to Kyoto
            </li>
            <li>
              <em>Day 4</em>Fushimi Inari
            </li>
          </ol>
          <span className="go">Use this trip</span>
        </div>
      </>
    ),
  },
  {
    name: "Your services",
    text: "Priority DMs, video calls, custom plans and plan reviews. Switch on the ones you like and set your hours.",
    screen: (
      <>
        <div className="scroll">
          <h4>Ask Mira</h4>
          <div className="card">
            <Row icon="dm" title="Priority DM" note="Answer within 1 day" end="₹299" />
            <Row icon="call" title="Video call" note="30 min · next Tue 6 pm" end="₹799" tap />
            <Row icon="plan" title="Custom plan" note="Answer within 3 days" end="₹1,999" />
            <Row icon="plan" title="Plan review" note="Answer within 2 days" end="₹499" />
          </div>
          <h4>Trips</h4>
          <Trip art="tokyo" title="Tokyo food weekend" note="3 days · Tokyo" price="Free" />
        </div>
        <div className="sheet">
          <b>Video call with Mira</b>
          <small>30 minutes, in your time</small>
          <ul className="times">
            <li>Tue 6 pm</li>
            <li className="picked">Tue 7 pm</li>
            <li>Wed 6 pm</li>
            <li>Thu 8 pm</li>
          </ul>
          <span className="go">Pick this time</span>
        </div>
      </>
    ),
  },
  {
    name: "Your affiliate links",
    text: "The shoes, the eSIM, the hotel you always book. Each one opens your own link, and is marked as an affiliate link.",
    screen: (
      <>
        <div className="scroll">
          <h4>Things Mira uses</h4>
          <div className="card">
            <Row icon="bag" title="Slip-on walking shoes" note="Shoe shop · Affiliate link" end={link} />
            <Row icon="bag" title="Light rain jacket" note="Outdoor shop · Affiliate link" end={link} />
            <Row icon="bag" title="Travel eSIM" note="eSIM seller · Affiliate link" end={link} tap />
            <Row icon="bag" title="Coin purse" note="Craft shop · Affiliate link" end={link} />
          </div>
          <h4>Trips</h4>
          <Trip art="hoi-an" title="Hoi An slowly" note="4 days · Hoi An, Da Nang" price="₹399" />
        </div>
        <div className="sheet low">
          <b>Opening the eSIM seller</b>
          <small>Through Mira’s own link</small>
        </div>
      </>
    ),
  },
];

const sceneMs = 5600;
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shows the four parts of a creator's page one after another, like a short film that can be paused and stepped through. */
export function PhoneDemo() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Starts when it comes into view, unless the visitor asked their device for less motion.
  useEffect(() => {
    if (!box.current || still()) return;
    const seen = new IntersectionObserver(([entry]) => !touched.current && setPlaying(entry.isIntersecting), { threshold: 0.35 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setAt((now) => (now + 1) % scenes.length), sceneMs);
    return () => clearTimeout(timer);
  }, [playing, at]);

  const hold = (next: boolean) => {
    touched.current = true;
    setPlaying(next);
  };

  return (
    <div className={playing ? "demo playing" : "demo"} ref={box} style={{ "--scene": `${sceneMs}ms` } as React.CSSProperties}>
      <div className="stage">
        <p className="now" aria-hidden="true">
          {scenes[at].name}
        </p>
        <div className="cell" aria-hidden="true">
          <i className="island" />
          <div className="bar">Mira Sen</div>
          <div className="scene" key={at}>
            {scenes[at].screen}
          </div>
        </div>
      </div>
      <div className="steps">
        <h2 id="pt-demo">How your page looks</h2>
        <ol>
          {scenes.map((scene, index) => (
            <li key={scene.name} className={index === at ? "on" : undefined}>
              <button
                type="button"
                aria-pressed={index === at}
                onClick={() => {
                  hold(false);
                  setAt(index);
                }}
              >
                <b>{scene.name}</b>
                <span>{scene.text}</span>
                <i aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
        <div className="demo-foot">
          <button type="button" className="b w s" onClick={() => hold(!playing)}>
            {playing ? "Pause" : "Play"}
          </button>
          <p className="note">Mira and her prices are made up, to show how a page looks.</p>
        </div>
      </div>
    </div>
  );
}
