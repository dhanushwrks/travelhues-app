import type { Metadata } from "next";
import Link from "next/link";

import { AppButton } from "@/components/explore/actions";
import { ExploreShell } from "@/components/explore/shell";
import { AppCodes } from "@/components/partners/app-codes";
import { CallForm } from "@/components/partners/call-form";
import { PhoneDemo } from "@/components/partners/phone-demo";
import { apiBase } from "@/lib/api";
import { explorePitch } from "@/lib/explore/pitches";
import { share } from "@/lib/explore/seo";
import { playStore } from "@/lib/site";
import "@/components/partners/partners.css";

type Props = { searchParams: Promise<{ invite?: string | string[] }> };

const title = "For travel creators";
const description = "Your own page for your trips, services and affiliate links, inside the app where people plan their trips.";

const tokenFrom = (value: string | string[] | undefined) => (typeof value === "string" && /^[\w-]{10,60}$/.test(value) ? value : "");

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const invited = !!tokenFrom((await searchParams).invite);
  return {
    title,
    description,
    alternates: { canonical: "/partners" },
    openGraph: { ...share, title, description, url: "/partners", images: "/opengraph-image" },
    // The address of an invited person opens an account, so no other site gets to see it.
    ...(invited ? { robots: { index: false }, referrer: "no-referrer" as const } : {}),
  };
}

/** Until when the invite works, or empty when it does not. */
async function openUntil(token: string) {
  if (!token) return "";
  try {
    const response = await fetch(`${apiBase}/invites/${token}`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
    if (!response.ok) return "";
    const { expiresAt } = (await response.json()) as { expiresAt: string };
    return new Date(expiresAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });
  } catch {
    return "";
  }
}

const forYou = [
  ["One link for everything", "Your trips, services and recommendations sit together. Put the link in your bio."],
  ["Your prices, your hours", "Choose what you offer, what it costs and when you are free. You see what you keep before you go live."],
  ["Your affiliate links stay yours", "Paste the links you already have. We count the views and taps so you know what works."],
  ["Help with the first one", "You join before launch, so we have time to set up your page and first trip with you."],
];
const growing = [
  ["Free to join", "Setting up your page costs nothing."],
  ["No sale, nothing to pay", "We keep a share only when a traveller buys from you."],
  ["Your links earn for you", "What your own affiliate links earn is all yours."],
];
const forTravellers = [
  ["Plans from someone who went", "Real days in a real order, from a person they already follow."],
  ["Easy to make their own", "They put in their dates, move a day, and share it with the people going."],
  ["Someone to ask", "When they get stuck they can message you, book a call or have you check their plan."],
  ["Everything in one place", "Your trip sits next to their flights, stays and tickets."],
];

export default async function PartnersPage({ searchParams }: Props) {
  const token = tokenFrom((await searchParams).invite);
  const until = await openUntil(token);
  const start = until ? { href: `/join/${token}`, label: "Set up my page" } : { href: "#call", label: "Ask for an invite" };
  return (
    <ExploreShell>
      <div className="pt">
        <section className="pt-hero">
          <div className="in">
            <p className="pt-tag">Early access for travel creators</p>
            <h1>Your trips, your advice, your own page</h1>
            <p className="pt-lead">Travelhues is where people plan their trips. We are letting a small group of creators in before launch, so their pages are ready when travellers arrive.</p>
            <div className="act">
              <Link className="b" href={start.href} rel="noreferrer">
                {start.label}
              </Link>
              <a className="b w" href={until ? "#call" : "#app"}>
                {until ? "Get a call" : "Get the app"}
              </a>
            </div>
            {until ? <p className="pt-until">Your invite works until {until}.</p> : null}
            {token && !until ? <p className="pt-until">This invite was used or has expired. Ask for a call and we will send a new one.</p> : null}
          </div>
        </section>

        <section className="p in" aria-labelledby="pt-demo">
          <PhoneDemo />
        </section>

        <section className="p in" aria-labelledby="pt-grow">
          <div className="pt-grow">
            <div>
              <h2 id="pt-grow">We grow as you grow</h2>
              <p>When you do well, we do well.</p>
            </div>
            <Rising />
            <Points items={growing} />
          </div>
        </section>

        <section className="p in pt-good">
          <div>
            <h2>What you get</h2>
            <Points items={forYou} />
          </div>
          <div>
            <h2>What travellers get</h2>
            <Points items={forTravellers} />
          </div>
        </section>

        <section className="p in">
          <div className="pt-early">
            <h2>What early access means</h2>
            <ol>
              <li>
                <h3>Now</h3>
                <p>Set up your page, add trips and try the app. We help you with it.</p>
              </li>
              <li>
                <h3>Before launch</h3>
                <p>Payments are not open yet. We tell you before they are, and you check your prices once more.</p>
              </li>
              <li>
                <h3>At launch</h3>
                <p>Travellers find your page from the first day.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="p in" id="app">
          <div className="pt-app">
            <div>
              <h2>Get the app</h2>
              <p>Point your phone’s camera at a code. The app is in testing, Android first and iPhone after.</p>
              {playStore ? null : (
                <div className="act">
                  <AppButton pitch={{ ...explorePitch, title: "Try the Android app early" }}>Get an Android invite</AppButton>
                </div>
              )}
            </div>
            <AppCodes />
          </div>
        </section>

        <section className="pt-call" id="call">
          <div className="in">
            <div>
              <h2>Rather talk first?</h2>
              <p>Leave your number and pick a time. Someone from Travelhues will call, show you around and answer your questions.</p>
            </div>
            <CallForm invite={token} />
          </div>
        </section>
      </div>
    </ExploreShell>
  );
}

/** Two lines that rise together: ours follows theirs. */
function Rising() {
  return (
    <svg viewBox="0 0 420 260" fill="none" aria-hidden="true">
      <path d="M8 236C120 226 214 196 284 128S378 48 396 40" />
      <path d="M8 252C130 246 226 222 298 158S386 88 404 80" />
      <circle cx="396" cy="40" r="9"/>
      <circle cx="404" cy="80" r="9"/>
      <text x="374" y="38" textAnchor="end">You</text>
      <text x="420" y="166" textAnchor="end">Travelhues</text>
    </svg>
  );
}

function Points({ items }: { items: string[][] }) {
  return (
    <ul>
      {items.map(([head, text]) => (
        <li key={head}>
          <h3>{head}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
