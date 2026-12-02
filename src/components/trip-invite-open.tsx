"use client";

import { useState } from "react";

const androidPackage = "com.travelhues.travelhues_mapp";

type TripInviteOpenProps = {
  token: string;
  appUrl: string;
  title: string;
  destination: string;
  role: string;
  expired: boolean;
  full: boolean;
};

/** Hands a browser invite to the app, and explains install when the app is missing. */
export function TripInviteOpen({
  token,
  appUrl,
  title,
  destination,
  role,
  expired,
  full,
}: TripInviteOpenProps) {
  const [needsInstall, setNeedsInstall] = useState(false);
  const closed = expired || full;
  const detail = [destination, role === "editor" ? "You can edit the trip" : "You can view the trip"]
    .filter(Boolean)
    .join(" · ");

  function openApp() {
    const android = /Android/i.test(navigator.userAgent);
    const started = Date.now();
    window.location.href = android
      ? `intent://open/trip-invite/${token}#Intent;scheme=travelhues;package=${androidPackage};end`
      : appUrl;
    window.setTimeout(() => {
      if (document.hidden || Date.now() - started > 2500) return;
      setNeedsInstall(true);
    }, 1400);
  }

  return (
    <article className="mx-auto grid w-full max-w-md gap-4 px-5 pt-8 pb-10">
      <p className="text-xs font-semibold tracking-wide text-primary">YOU ARE INVITED</p>
      <h1 className="font-display text-3xl">{title}</h1>
      {detail ? <p className="text-sm leading-6 text-muted-foreground">{detail}</p> : null}
      {closed ? (
        <p className="text-sm leading-6">
          {expired
            ? "This invite has expired or was already used. Ask for a new link."
            : "This trip is already full."}
        </p>
      ) : (
        <>
          <p className="text-sm leading-6 text-muted-foreground">
            TravelHues opens this trip. If you do not have the app yet, install it, then come back
            to this page and tap Open.
          </p>
          <button
            type="button"
            onClick={openApp}
            className="h-12 rounded-full bg-primary text-sm font-medium text-primary-foreground"
          >
            Open in the app
          </button>
          {needsInstall ? (
            <div className="grid gap-3 rounded-3xl bg-card p-4 text-sm leading-6">
              <p>The app did not open. Install TravelHues, then return here and tap Open.</p>
              <a
                className="font-medium text-primary"
                href={`https://play.google.com/store/apps/details?id=${androidPackage}`}
              >
                Get it on Google Play
              </a>
              <p className="text-muted-foreground">On iPhone, install TravelHues from the App Store, then come back.</p>
            </div>
          ) : null}
        </>
      )}
    </article>
  );
}
