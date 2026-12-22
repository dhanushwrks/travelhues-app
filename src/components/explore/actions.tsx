"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import { Picture } from "@/components/explore/picture";
import { apiBase } from "@/lib/api";
import { disclosure } from "@/lib/site";
import { supabaseKey, supabaseUrl } from "@/lib/supabase";

/** The Play Store page, once the app is there. Until then people ask for an invite. */
const playStore = process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "";

/** What the pop-up says about the app, and the phone it draws. */
export type Pitch = {
  title: string;
  points: string[];
  picture: string;
  screen: string;
  rows: [string, string][];
  /** Saved with the email when someone waits for a place we do not have. */
  wants?: string;
};

export type Offer = { title: string; text: string; links: { partner: string; name: string; what: string; href: string }[] };

type Search = { place: string; destination: string; words?: string };

/** The API counts the tap, adds our partner id and sends the person on. */
function partnerHref(partner: string, search: Search) {
  const query = new URLSearchParams({ place: search.place, destination: search.destination, ...(search.words ? { words: search.words } : {}), surface: "web:trip" });
  return `${apiBase}/r/go/${partner}?${query}`;
}

export const activityOffer = (search: Search & { words: string }): Offer => ({
  title: "Book this stop",
  text: `We will search for “${search.words}”. Compare what is included before you pay.`,
  links: [
    { partner: "klook", name: "Klook", what: "Tickets, tours and transfers", href: partnerHref("klook", search) },
    { partner: "getyourguide", name: "GetYourGuide", what: "Guided tours and day trips", href: partnerHref("getyourguide", search) },
    { partner: "viator", name: "Viator", what: "Tours and activities", href: partnerHref("viator", search) },
  ],
});

export const stayOffer = (search: Search): Offer => ({
  title: `Stays in ${search.place}`,
  text: "Pick your dates on the partner’s site.",
  links: [{ partner: "booking", name: "Booking.com", what: "Hotels, guesthouses and resorts", href: partnerHref("booking", search) }],
});

const Actions = createContext<{ ask: (pitch: Pitch) => void; book: (offer: Offer) => void }>({ ask: () => {}, book: () => {} });
export const useActions = () => useContext(Actions);

export function ActionsProvider({ children }: { children: React.ReactNode }) {
  const [pitch, setPitch] = useState<Pitch | null>(null);
  const [offer, setOffer] = useState<Offer | null>(null);
  const [value] = useState(() => ({ ask: (next: Pitch) => setPitch(next), book: (next: Offer) => setOffer(next) }));
  const closePitch = useCallback(() => setPitch(null), []);
  const closeOffer = useCallback(() => setOffer(null), []);
  return (
    <Actions value={value}>
      {children}
      {pitch ? <AppDialog pitch={pitch} onClose={closePitch} /> : null}
      {offer ? <BookDialog offer={offer} onClose={closeOffer} /> : null}
    </Actions>
  );
}

function Dialog({ label, className, onClose, children }: { label: string; className?: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog ref={ref} className={className} aria-labelledby={label} onClose={onClose} onClick={(event) => event.target === ref.current && ref.current.close()}>
      <button type="button" className="x" aria-label="Close" onClick={() => ref.current?.close()}>
        <svg viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M2 2l12 12M14 2 2 14" />
        </svg>
      </button>
      {children}
    </dialog>
  );
}

function BookDialog({ offer, onClose }: { offer: Offer; onClose: () => void }) {
  return (
    <Dialog label="book-title" className="book-dialog" onClose={onClose}>
      <div className="say">
        <h2 id="book-title">{offer.title}</h2>
        <p>{offer.text}</p>
        <ul>
          {offer.links.map((link) => (
            <li key={link.partner}>
              <a href={link.href} target="_blank" rel="sponsored nofollow noopener">
                <b>{link.name}</b>
                {link.what}
              </a>
            </li>
          ))}
        </ul>
        <p className="note">These open the partner’s own site, where you see prices and pay. {disclosure}</p>
      </div>
    </Dialog>
  );
}

function AppDialog({ pitch, onClose }: { pitch: Pitch; onClose: () => void }) {
  return (
    <Dialog label="app-title" onClose={onClose}>
      <div className="pop">
        <div className="pic" aria-hidden="true">
          <Picture src={pitch.picture} eager />
          <div className="ph">
            <b>{pitch.screen}</b>
            <ol>
              {pitch.rows.slice(0, 4).map(([top, text]) => (
                <li key={top + text}>
                  <span>{top}</span>
                  {text}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="say">
          <h2 id="app-title">{pitch.title}</h2>
          <ul>
            {pitch.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {playStore ? (
            <>
              <a className="b" href={playStore}>
                Install from Google Play
              </a>
              <p className="note">Free. On a computer? Open this page on your Android phone.</p>
            </>
          ) : (
            <InviteForm wants={pitch.wants} />
          )}
          <button type="button" className="link" onClick={(event) => event.currentTarget.closest("dialog")?.close()}>
            Not now
          </button>
        </div>
      </div>
    </Dialog>
  );
}

/** Joins the same waitlist as travelhues.in (`site_signups`, which the public key can add to and never read). */
function InviteForm({ wants }: { wants?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [problem, setProblem] = useState("");
  const done = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state === "done") done.current?.focus();
  }, [state]);

  async function send(form: FormData) {
    // People never see this field, so whoever filled it in is not a person.
    if (form.get("website")) return setState("done");
    setState("sending");
    setProblem("");
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/site_signups`, {
        method: "POST",
        headers: { apikey: supabaseKey, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ kind: "tester", email: String(form.get("email")).trim(), message: wants ? `Wants trips for: ${wants}`.slice(0, 200) : "" }),
      });
      if (response.ok) return setState("done");
      setProblem(response.status === 400 ? "Check the email address and try again." : "That did not go through. Please try again in a minute.");
    } catch {
      setProblem("No connection. Check your internet and try again.");
    }
    setState("idle");
  }

  if (state === "done") {
    return (
      <p className="ok" role="status" tabIndex={-1} ref={done}>
        You are on the list. We will email you when it is your turn to test.
      </p>
    );
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void send(new FormData(event.currentTarget));
      }}
    >
      <label htmlFor="invite-email">The app is in testing. Get an invite to install it.</label>
      <input id="invite-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" />
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="b" disabled={state === "sending"}>
        {state === "sending" ? "Joining" : "Send me an invite"}
      </button>
      <p className="bad" role="alert">
        {problem}
      </p>
      <p className="note">
        Android first. We email you about the Travelhues test, and you can leave any time. <a href="https://travelhues.in/privacy">Privacy policy</a>
      </p>
    </form>
  );
}

export function AppButton({ pitch, className = "b", children }: { pitch: Pitch; className?: string; children: React.ReactNode }) {
  const { ask } = useActions();
  return (
    <button type="button" className={className} onClick={() => ask(pitch)}>
      {children}
    </button>
  );
}
