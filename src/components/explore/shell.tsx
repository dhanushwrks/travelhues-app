import { Bricolage_Grotesque, Geist } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

import { ActionsProvider, AppButton } from "@/components/explore/actions";
import { loadPlaces, loadTrips } from "@/lib/explore/load";
import { planPitch } from "@/lib/explore/pitches";
import { getSession, homeForRole } from "@/lib/session";
import { disclosure } from "@/lib/site";
import "./explore.css";

const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-head" });
const body = Geist({ subsets: ["latin"], variable: "--font-body" });

/** The frame of the public pages: header, footer, and the pop-ups every button can open. */
export async function ExploreShell({ children }: { children: React.ReactNode }) {
  const [session, trips, places] = await Promise.all([getSession(), loadTrips(), loadPlaces()]);
  return (
    <div className={`web ${head.variable} ${body.variable}`}>
      <ActionsProvider>
        <header className="site-head">
          <div className="in">
            <Link href="/" aria-label="Travelhues home">
              <Image src="/explore/logo.png" alt="Travelhues" width={614} height={152} priority />
            </Link>
            <nav className="site-nav" aria-label="Main">
              <Link href="/itineraries">Trips</Link>
              <Link href="/places">Places</Link>
              {session ? <Link href={homeForRole(session.role)}>My Travelhues</Link> : null}
            </nav>
            <AppButton pitch={planPitch} className="b s">
              Plan a trip
            </AppButton>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-foot">
          <div className="in index">
            <ul>
              {trips.map((trip) => (
                <li key={trip.slug}>
                  <Link href={`/itineraries/${trip.slug}`}>{trip.title}</Link>
                </li>
              ))}
              {places.map(({ card }) => (
                <li key={card.slug}>
                  <Link href={`/places/${card.slug}`}>{card.name} itineraries</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="in">
            <p>{disclosure}</p>
            <ul>
              <li>
                <Link href="/partners">For creators</Link>
              </li>
              {["about", "contact", "privacy", "terms"].map((page) => (
                <li key={page}>
                  <a href={`https://travelhues.in/${page}`}>{page[0].toUpperCase() + page.slice(1)}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </ActionsProvider>
    </div>
  );
}
