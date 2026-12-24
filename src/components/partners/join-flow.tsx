"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { AppButton } from "@/components/explore/actions";
import { AppCodes } from "@/components/partners/app-codes";
import { explorePitch } from "@/lib/explore/pitches";
import { ask, handleFrom, linkFrom, offers, otherLinks, type Channel, type Invite, type OtherLink } from "@/lib/join";
import { playStore } from "@/lib/site";

export type Country = { code: string; name: string };

type Draft = {
  step: number;
  email: string;
  code: string;
  /** The address we know is theirs, or could not check. */
  emailDone: string;
  name: string;
  handle: string;
  country: string;
  born: string;
  bio: string;
  instagram: string;
  youtube: string;
  links: Partial<Record<OtherLink, string>>;
  offers: string[];
};
type Done = { name: string; email: string; handle: string };

const steps = ["Your email", "About you", "Where people follow you", "Last step"];
const count = (value: number) => value.toLocaleString("en-IN");
const bareHandle = (value: string) => value.trim().replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "").replace(/^@/, "").split(/[/?#]/)[0].toLowerCase();
const never = () => () => {};

function read<T>(key: string): T | null {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}
function keep(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private windows may refuse. Only going to Instagram and back needs it.
  }
}

function firstDraft({ email, known, creator, prefill, channels }: Invite): Draft {
  const social = (platform: string) => [creator?.social, ...(prefill?.socials ?? [])].find((row) => row?.platform === platform)?.url ?? "";
  const name = known?.name || creator?.displayName || prefill?.name || "";
  const instagram = channels.find((row) => row.platform === "instagram")?.handle || known?.instagram || bareHandle(social("instagram"));
  return {
    step: 0,
    email: email?.email ?? "",
    code: "",
    emailDone: "",
    name,
    handle: creator?.handle || prefill?.handle || handleFrom(instagram || name),
    country: known?.country || prefill?.country || "",
    born: prefill?.dateOfBirth ?? "",
    bio: prefill?.bio ?? "",
    instagram,
    youtube: known?.youtube || social("youtube"),
    links: Object.fromEntries((Object.keys(otherLinks) as OtherLink[]).flatMap((key) => (social(key) ? [[key, social(key)]] : []))),
    offers: [],
  };
}

type Props = { token: string; invite: Invite | null; down: boolean; countries: Country[]; /** Back from Instagram, connected or not. */ back: "yes" | "no" | "" };

/** Four steps from an invite to an account that waits for an admin's yes. */
export function JoinFlow(props: Props) {
  // What was typed is in this browser tab, which the server cannot see.
  const here = useSyncExternalStore(never, () => true, () => false);
  return here ? <Join {...props} /> : <section className="jn-wait" aria-busy="true" />;
}

function Join({ token, invite, down, countries, back }: Props) {
  const [done, setDone] = useState(() => read<Done>(`th-joined:${token}`));
  if (done) return <Congratulations {...done} />;
  if (!invite) return <Closed down={down} />;
  return (
    <Steps
      token={token}
      invite={invite}
      countries={countries}
      back={back}
      onDone={(row) => {
        keep(`th-joined:${token}`, row);
        try {
          sessionStorage.removeItem(`th-join:${token}`);
        } catch {
          // Nothing was kept then.
        }
        setDone(row);
        window.scrollTo(0, 0);
      }}
    />
  );
}

function Steps({ token, invite, countries, back, onDone }: { token: string; invite: Invite; countries: Country[]; back: Props["back"]; onDone: (row: Done) => void }) {
  const key = `th-join:${token}`;
  const [draft, setDraft] = useState<Draft>(() => {
    const first = firstDraft(invite);
    const row = { ...first, ...read<Draft>(key) };
    return back === "yes" ? { ...row, instagram: first.instagram } : row;
  });
  const [channels, setChannels] = useState(invite.channels);
  const [busy, setBusy] = useState("");
  const [problem, setProblem] = useState(back === "no" ? "Instagram was not connected. Only creator and business accounts can connect. You can also type your name." : "");
  const [codeSent, setCodeSent] = useState(false);
  const [show, setShow] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const { step } = draft;
  const set = (change: Partial<Draft>) => setDraft((row) => ({ ...row, ...change }));

  useEffect(() => keep(key, { ...draft, code: "" }), [key, draft]);

  const instagram = channels.find((row) => row.platform === "instagram" && row.handle === bareHandle(draft.instagram)) ?? null;
  const youtube = channels.find((row) => row.platform === "youtube" && row.handle === draft.youtube.trim()) ?? null;

  function go(to: number) {
    set({ step: to });
    setProblem("");
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      title.current?.closest("section")?.scrollIntoView({ block: "start" });
    });
  }
  /** Runs one thing at a time, and says what went wrong. */
  async function run(what: string, work: () => Promise<void>) {
    if (busy) return;
    setBusy(what);
    setProblem("");
    try {
      await work();
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
    setBusy("");
  }

  async function sendCode() {
    const { checked, sent } = await ask<{ checked: boolean; sent: boolean }>(`${token}/email`, { email: draft.email });
    if (checked || !sent) {
      set({ emailDone: draft.email });
      go(1);
    } else setCodeSent(true);
  }
  async function findYoutube() {
    const { handle, channel } = await ask<{ handle: string; channel: Channel | null }>(`${token}/youtube`, { channel: draft.youtube });
    if (channel) setChannels((rows) => [...rows.filter((row) => row.platform !== "youtube"), channel]);
    set({ youtube: handle });
    return handle;
  }

  const submit = [
    async () => {
      if (draft.emailDone === draft.email) return go(1);
      if (!codeSent) return sendCode();
      await ask(`${token}/email/check`, { email: draft.email, code: draft.code });
      set({ emailDone: draft.email });
      go(1);
    },
    async () => {
      const { available } = await ask<{ available: boolean }>(`${token}/handles/${encodeURIComponent(draft.handle)}`);
      if (!available) throw new Error(`${draft.handle} is taken. Try another page name.`);
      if (draft.bio.trim() && draft.bio.trim().length < 20) throw new Error("Make the line about you a little longer, or leave it empty.");
      go(2);
    },
    async () => {
      const typed = Object.entries(draft.links).filter(([, value]) => value?.trim()) as [OtherLink, string][];
      if (!draft.instagram.trim() && !draft.youtube.trim() && !typed.length) throw new Error("Add at least one account, so we can see your work.");
      if (draft.instagram.trim() && !/^[a-z0-9._]{1,30}$/.test(bareHandle(draft.instagram))) throw new Error("Check your Instagram name.");
      const wrong = typed.find(([platform, value]) => !linkFrom(platform, value));
      if (wrong) throw new Error(`Check your ${otherLinks[wrong[0]].name} link.`);
      if (draft.youtube.trim() && !youtube) await findYoutube();
      go(3);
    },
  ];

  async function finish(form: FormData) {
    const socials = [
      ...(draft.instagram.trim() ? [{ platform: "instagram", url: `https://www.instagram.com/${bareHandle(draft.instagram)}` }] : []),
      ...(draft.youtube.trim() ? [{ platform: "youtube", url: `https://www.youtube.com/${draft.youtube.trim()}` }] : []),
      ...(Object.entries(draft.links) as [OtherLink, string][]).flatMap(([platform, value]) => (value.trim() ? [{ platform, url: linkFrom(platform, value) }] : [])),
    ];
    await ask(`${token}/redeem`, {
      email: draft.email,
      emailCode: draft.code,
      password: String(form.get("password") ?? ""),
      displayName: draft.name.trim(),
      username: draft.handle,
      country: draft.country,
      dateOfBirth: draft.born,
      bio: draft.bio.trim() || undefined,
      hobbies: [],
      countriesTraveled: [],
      socials,
      offers: draft.offers,
    });
    onDone({ name: draft.name.trim(), email: draft.email, handle: draft.handle });
  }

  const word = busy === "next" ? (step === 3 ? "Creating your page" : "Checking") : step === 0 && codeSent && draft.emailDone !== draft.email ? "Check the code" : step === 3 ? "Send for approval" : "Continue";
  const oldest = new Date();
  oldest.setFullYear(oldest.getFullYear() - 13);

  return (
    <section className="jn">
      <div className="in">
        <Page draft={draft} country={countries.find((row) => row.code === draft.country)?.name ?? ""} />
        <form
          className="pt-form"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void run("next", step === 3 ? () => finish(form) : submit[step]);
          }}
        >
          <div className="full jn-top">
            <ol aria-label="Steps">
              {steps.map((name, index) => (
                <li key={name} className={index <= step ? "on" : ""} aria-current={index === step ? "step" : undefined}>
                  <span>{name}</span>
                </li>
              ))}
            </ol>
            <h1 tabIndex={-1} ref={title}>
              {[draft.name ? `Hello ${draft.name.trim().split(/\s+/)[0]}, is this you?` : "Welcome. What is your email?", "Tell people who you are", "Where do people follow you?", "What would you like to do here?"][step]}
            </h1>
            <p>
              {
                [
                  "You will sign in to the app with this address.",
                  "This is what travellers see on your page. You can change it later.",
                  "Add at least one. It shows us your work, and links your page to you.",
                  "Pick any that fit. This helps us set things up with you.",
                ][step]
              }
            </p>
          </div>

          {step === 0 ? (
            <>
              <label className="full">
                Email
                <input
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  value={draft.email}
                  onChange={(event) => {
                    set({ email: event.target.value, code: "" });
                    setCodeSent(false);
                  }}
                />
              </label>
              {invite.email?.proven ? <p className="full note">{draft.email.trim().toLowerCase() === invite.email.email ? "We sent your invite here, so there is nothing to check." : "This is not the address we invited, so we will send it a code."}</p> : null}
              {codeSent && draft.emailDone !== draft.email ? (
                <>
                  <label className="full">
                    Code from the email
                    <input inputMode="numeric" autoComplete="one-time-code" required maxLength={8} placeholder="6 digits" value={draft.code} onChange={(event) => set({ code: event.target.value })} />
                  </label>
                  <p className="full note">
                    We sent it to {draft.email}.{" "}
                    <button type="button" className="jn-text" onClick={() => void run("code", sendCode)}>
                      Send a new code
                    </button>
                  </p>
                </>
              ) : null}
            </>
          ) : null}

          {step === 1 ? (
            <>
              <label>
                Your name
                <input required maxLength={80} autoComplete="name" value={draft.name} onChange={(event) => set({ name: event.target.value })} />
              </label>
              <label>
                Page name
                <input required minLength={3} maxLength={30} autoCapitalize="none" spellCheck={false} value={draft.handle} onChange={(event) => set({ handle: event.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, "-") })} />
              </label>
              <label>
                Country
                <select required autoComplete="country" value={draft.country} onChange={(event) => set({ country: event.target.value })}>
                  <option value="" disabled>
                    Choose a country
                  </option>
                  {countries.map((row) => (
                    <option key={row.code} value={row.code}>
                      {row.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Date of birth
                <input type="date" required autoComplete="bday" min="1900-01-01" max={oldest.toLocaleDateString("en-CA")} value={draft.born} onChange={(event) => set({ born: event.target.value })} />
              </label>
              <label className="full">
                A line about you (optional)
                <textarea rows={2} maxLength={600} placeholder="Where you go and how you like to travel" value={draft.bio} onChange={(event) => set({ bio: event.target.value })} />
              </label>
              <p className="full note">Your date of birth stays private.</p>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div className="full jn-link">
                {instagram?.connected ? (
                  <Found channel={instagram} onChange={() => set({ instagram: "" })} />
                ) : (
                  <>
                    <label>
                      Instagram
                      <input autoCapitalize="none" spellCheck={false} maxLength={100} placeholder="@yourname" value={draft.instagram} onChange={(event) => set({ instagram: event.target.value })} />
                    </label>
                    {invite.connect.instagram ? (
                      <>
                        <button
                          type="button"
                          className="b w"
                          disabled={!!busy}
                          onClick={() =>
                            void run("instagram", async () => {
                              window.location.assign((await ask<{ url: string }>(`${token}/instagram`, {})).url);
                            })
                          }
                        >
                          {busy === "instagram" ? "Opening" : "Connect"}
                        </button>
                        <p className="note">Connecting shows us your followers, posts and usual likes, once. We cannot post, and we never see your password. It works with creator and business accounts.</p>
                      </>
                    ) : null}
                  </>
                )}
              </div>
              <div className="full jn-link">
                {youtube && youtube.followers !== null ? (
                  <Found channel={youtube} onChange={() => set({ youtube: "" })} />
                ) : (
                  <>
                    <label>
                      YouTube
                      <input autoCapitalize="none" spellCheck={false} maxLength={200} placeholder="@yourchannel" value={draft.youtube} onChange={(event) => set({ youtube: event.target.value })} />
                    </label>
                    {draft.youtube.trim() && !youtube ? (
                      <button type="button" className="b w" disabled={!!busy} onClick={() => void run("youtube", async () => void (await findYoutube()))}>
                        {busy === "youtube" ? "Looking" : "Find it"}
                      </button>
                    ) : null}
                  </>
                )}
              </div>
              {(Object.keys(otherLinks) as OtherLink[])
                .filter((platform) => draft.links[platform] !== undefined)
                .map((platform) => (
                  <label key={platform} className="full">
                    {otherLinks[platform].name}
                    <input autoCapitalize="none" spellCheck={false} maxLength={250} placeholder={otherLinks[platform].hint} value={draft.links[platform]} onChange={(event) => set({ links: { ...draft.links, [platform]: event.target.value } })} />
                  </label>
                ))}
              <div className="full jn-more">
                {(Object.keys(otherLinks) as OtherLink[])
                  .filter((platform) => draft.links[platform] === undefined)
                  .map((platform) => (
                    <button key={platform} type="button" onClick={() => set({ links: { ...draft.links, [platform]: "" } })}>
                      Add {otherLinks[platform].name}
                    </button>
                  ))}
              </div>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <fieldset className="full jn-offers">
                <legend className="jn-hide">What you want to do</legend>
                {offers.map(([id, name, text]) => (
                  <label key={id}>
                    <input type="checkbox" checked={draft.offers.includes(id)} onChange={(event) => set({ offers: event.target.checked ? [...draft.offers, id] : draft.offers.filter((item) => item !== id) })} />
                    <span>
                      <b>{name}</b>
                      {text}
                    </span>
                  </label>
                ))}
              </fieldset>
              <label className="full">
                Choose a password for the app
                <span className="jn-pass">
                  <input name="password" type={show ? "text" : "password"} required minLength={8} maxLength={72} autoComplete="new-password" placeholder="At least 8 characters" />
                  <button type="button" onClick={() => setShow(!show)}>
                    {show ? "Hide" : "Show"}
                  </button>
                </span>
              </label>
              {/* So password managers save it with the address. */}
              <input className="trap" type="email" autoComplete="username" value={draft.email} readOnly tabIndex={-1} aria-hidden="true" />
              <label className="full tick">
                <input type="checkbox" required />
                <span>
                  I agree to the{" "}
                  <a href="https://travelhues.in/terms" target="_blank" rel="noreferrer">
                    Terms
                  </a>{" "}
                  and the{" "}
                  <a href="https://travelhues.in/privacy" target="_blank" rel="noreferrer">
                    Privacy policy
                  </a>
                </span>
              </label>
            </>
          ) : null}

          <p className="bad full" role="alert">
            {problem}
          </p>
          <div className="full jn-go">
            {step > 0 ? (
              <button type="button" className="b w" disabled={!!busy} onClick={() => go(step - 1)}>
                Back
              </button>
            ) : null}
            <button className="b" disabled={!!busy}>
              {word}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

const nameOf = { instagram: "Instagram", youtube: "YouTube" };

function Found({ channel, onChange }: { channel: Channel; onChange: () => void }) {
  const { platform, handle, followers, posts, likes, connected } = channel;
  const facts = [
    followers !== null && [count(followers), platform === "youtube" ? "subscribers" : "followers"],
    posts !== null && [count(posts), platform === "youtube" ? "videos" : "posts"],
    likes !== null && [count(likes), "likes on a usual post"],
  ].filter((row) => !!row);
  return (
    <div className="jn-found">
      <p>
        <b>{nameOf[platform]}</b> {handle.startsWith("channel/") ? channel.name : `@${handle.replace(/^@/, "")}`}
        {connected ? <em>Connected</em> : null}
      </p>
      {facts.length ? (
        <dl>
          {facts.map(([value, label]) => (
            <div key={label}>
              <dd>{value}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
      ) : null}
      <button type="button" className="jn-text" onClick={onChange}>
        Use another account
      </button>
    </div>
  );
}

/** Their page as it fills up. */
function Page({ draft, country }: { draft: Draft; country: string }) {
  const name = draft.name.trim();
  const accounts = [draft.instagram.trim() && "Instagram", draft.youtube.trim() && "YouTube", ...(Object.keys(draft.links) as OtherLink[]).map((key) => draft.links[key]?.trim() && otherLinks[key].name)].filter(Boolean);
  return (
    <aside className="jn-side" aria-hidden="true">
      <div className="jn-page">
        <span className="jn-face">{name ? name[0].toUpperCase() : ""}</span>
        <h2>{name || "Your name"}</h2>
        <p>
          {draft.handle ? `@${draft.handle}` : "@yourpage"}
          {country ? `, ${country}` : ""}
        </p>
        {draft.bio.trim() ? <p className="bio">{draft.bio}</p> : null}
        <ul>
          {accounts.map((label) => (
            <li key={label}>{label}</li>
          ))}
          {offers.filter(([id]) => draft.offers.includes(id)).map(([id, label]) => (
            <li key={id} className="wants">
              {label}
            </li>
          ))}
        </ul>
      </div>
      <p className="jn-tag">Your page, as you fill it in</p>
    </aside>
  );
}

function Congratulations({ name, email, handle }: Done) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus({ preventScroll: true }), []);
  return (
    <>
      <section className="pt-hero jn-yes">
        <div className="in">
          <p className="pt-tag">Waiting for approval</p>
          <h1 tabIndex={-1} ref={title}>
            Congratulations, {name.split(/\s+/)[0]}
          </h1>
          <p className="pt-lead">Your page @{handle} is with us. We look at every new creator ourselves, and tell you in the app when yours is approved. Until then only you can see it.</p>
        </div>
      </section>
      <section className="p in">
        <div className="pt-app">
          <div>
            <h2>Get the app and carry on</h2>
            <p>Sign in with {email} and the password you just chose. On a computer, point your phone’s camera at a code to get the app. It is in testing, Android first and iPhone after.</p>
            <div className="act">
              {playStore ? null : <AppButton pitch={{ ...explorePitch, title: "Try the Android app early" }}>Get an Android invite</AppButton>}
              <Link className="b w" href="/partners#call">
                Ask for a call
              </Link>
            </div>
          </div>
          <AppCodes />
        </div>
      </section>
      <section className="p in">
        <div className="pt-early">
          <h2>What to do while you wait</h2>
          <ol>
            <li>
              <h3>Add a photo</h3>
              <p>A face and a line about you make the page yours.</p>
            </li>
            <li>
              <h3>Add your first trip</h3>
              <p>One you know well. Travellers see it once you are approved.</p>
            </li>
            <li>
              <h3>Choose what you offer</h3>
              <p>Set your services, prices and free hours. Payments are not open yet.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="p in jn-look">
        <h2>Have a look around</h2>
        <div className="act">
          <Link className="b w" href="/itineraries">
            Trips people use
          </Link>
          <Link className="b w" href="/places">
            Places
          </Link>
        </div>
      </section>
    </>
  );
}

function Closed({ down }: { down: boolean }) {
  return (
    <section className="p in">
      <div className="jn-closed">
        <h1>{down ? "We cannot open your invite right now" : "This invite is closed"}</h1>
        <p>{down ? "Nothing is lost. Please try again in a few minutes." : "It was used already or has expired. If you set up your page with it, sign in on the app. If not, ask for a call and we will send a new one."}</p>
        <div className="act">
          {down ? (
            <button className="b" onClick={() => window.location.reload()}>
              Try again
            </button>
          ) : (
            <>
              <Link className="b" href="/partners#app">
                Get the app
              </Link>
              <Link className="b w" href="/partners#call">
                Ask for a call
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
