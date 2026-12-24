"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { apiBase } from "@/lib/api";

const slots = [
  { id: "morning", name: "Morning", hours: "9 to 12" },
  { id: "afternoon", name: "Afternoon", hours: "12 to 4" },
  { id: "evening", name: "Evening", hours: "4 to 8" },
];

/** Today and the time zone of the visitor. The server knows neither, so it guesses India. */
const where = () => {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
  return `${new Date().toLocaleDateString("en-CA", { timeZone: zone })}|${zone}`;
};
const guess = () => `${new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })}|Asia/Kolkata`;
const never = () => () => {};

function nextDays(today: string) {
  const start = Date.parse(`${today}T00:00:00Z`);
  return Array.from({ length: 14 }, (_, index) => {
    const date = new Date(start + index * 86_400_000);
    const name = date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
    return { value: date.toISOString().slice(0, 10), name: index === 0 ? `Today, ${name}` : index === 1 ? `Tomorrow, ${name}` : name };
  });
}

/** Asks us to phone. The API keeps the request for the admin desk. */
export function CallForm({ invite }: { invite: string }) {
  const [today, timeZone] = useSyncExternalStore(never, where, guess).split("|");
  const days = nextDays(today);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [problem, setProblem] = useState("");
  const [asked, setAsked] = useState("");
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state === "done") done.current?.focus();
  }, [state]);

  async function send(form: FormData) {
    setState("sending");
    setProblem("");
    const text = (name: string) => String(form.get(name) ?? "").trim();
    try {
      const response = await fetch(`${apiBase}/callback-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: text("name"),
          phone: text("phone"),
          email: text("email"),
          day: text("day"),
          slot: text("slot"),
          note: text("note"),
          website: text("website"),
          consent: form.get("consent") === "on",
          timeZone,
          invite,
        }),
      });
      if (response.ok) {
        const day = days.find((item) => item.value === text("day"))?.name.replace(/^(Today|Tomorrow), /, "");
        setAsked(`${day}, ${slots.find((item) => item.id === text("slot"))?.name.toLowerCase()}`);
        return setState("done");
      }
      const body = (await response.json().catch(() => null)) as { message?: string } | null;
      setProblem(response.status < 500 && body?.message ? body.message : "That did not go through. Please try again in a minute.");
    } catch {
      setProblem("No connection. Check your internet and try again.");
    }
    setState("idle");
  }

  if (state === "done") {
    return (
      <div className="pt-form pt-done" role="status" tabIndex={-1} ref={done}>
        <h3>We will call you</h3>
        <p>You chose {asked}. If that time does not work for us, we will email you to find another.</p>
      </div>
    );
  }
  return (
    <form
      className="pt-form"
      onSubmit={(event) => {
        event.preventDefault();
        void send(new FormData(event.currentTarget));
      }}
    >
      <label>
        Your name
        <input name="name" required maxLength={80} autoComplete="name" />
      </label>
      <label>
        Phone number
        <input name="phone" type="tel" required maxLength={40} autoComplete="tel" placeholder="+91 98765 43210" />
      </label>
      <label className="full">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" />
      </label>
      <label className="full">
        Day
        <select name="day" required defaultValue="">
          <option value="" disabled>
            Choose a day
          </option>
          {days.map((day) => (
            <option key={day.value} value={day.value}>
              {day.name}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="full">
        <legend>Time that suits you</legend>
        <div className="slots">
          {slots.map((slot) => (
            <label key={slot.id}>
              <input type="radio" name="slot" value={slot.id} required />
              <span>
                <b>{slot.name}</b>
                {slot.hours}
              </span>
            </label>
          ))}
        </div>
        <p className="note">In your time, {timeZone.split("/").at(-1)?.replaceAll("_", " ").replace("Calcutta", "Kolkata")}</p>
      </fieldset>
      <label className="full">
        Anything we should know? (optional)
        <textarea name="note" rows={2} maxLength={300} placeholder="Your channel, or what you want to ask" />
      </label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="full tick">
        <input type="checkbox" name="consent" required />
        <span>
          Travelhues may call and email me about joining. <a href="https://travelhues.in/privacy" target="_blank" rel="noreferrer">Privacy policy</a>
        </span>
      </label>
      <p className="bad full" role="alert">
        {problem}
      </p>
      <button className="b full" disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Ask for a call"}
      </button>
    </form>
  );
}
