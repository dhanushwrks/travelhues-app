import { apiBase } from "@/lib/api";

export type Channel = { platform: "instagram" | "youtube"; handle: string; name: string; followers: number | null; posts: number | null; likes: number | null; connected: boolean };

/** What the API tells the holder of an open invite. */
export type Invite = {
  expiresAt: string;
  /** Where the invite was sent. `proven`: the link itself shows it is theirs. */
  email: { email: string; proven: boolean } | null;
  known: { name: string; country: string; instagram: string; youtube: string } | null;
  /** Accounts connected or looked up on this page. */
  channels: Channel[];
  connect: { instagram: boolean };
  /** What the admin set for the creator's page. */
  creator: { displayName: string; handle: string; social: { platform: string; url: string } | null } | null;
  /** What they wrote when they asked to join. */
  prefill: { name: string; country: string; dateOfBirth: string; socials: { platform: string; url: string }[]; handle: string; bio: string } | null;
};

/** Their other accounts. A name is enough where the address follows from it. */
export const otherLinks = {
  tiktok: { name: "TikTok", hint: "@yourname", start: "https://www.tiktok.com/@" },
  facebook: { name: "Facebook", hint: "facebook.com/yourpage", start: "https://www.facebook.com/" },
  x: { name: "X", hint: "@yourname", start: "https://x.com/" },
  linkedin: { name: "LinkedIn", hint: "linkedin.com/in/yourname", start: "https://www.linkedin.com/in/" },
  website: { name: "Website", hint: "yourname.com", start: "" },
} as const;
export type OtherLink = keyof typeof otherLinks;

export const offers = [
  ["trips", "Share my trips", "Day plans people can use for their own trip"],
  ["services", "Help people plan", "Messages, calls and plan checks at your price"],
  ["groups", "Host group trips", "Take people along with you"],
  ["videos", "Post travel videos", "Short videos linked to your trips"],
  ["links", "Recommend what I use", "Your own affiliate links in one place"],
] as const;

/** A full address from "@name", "site.com/name" or a pasted link. Null when it cannot be one. */
export function linkFrom(platform: OtherLink, typed: string) {
  const text = typed.trim();
  const { start } = otherLinks[platform];
  const isName = /^@?[\p{L}\p{N}_-][\p{L}\p{N}._-]*$/u.test(text) && start && !/\.(com|in|net|org|co)$/i.test(text);
  try {
    const url = new URL(isName ? `${start}${text.replace(/^@/, "")}` : /^https?:\/\//i.test(text) ? text : `https://${text}`);
    return url.hostname.includes(".") && !/\s/.test(text) ? url.toString() : null;
  } catch {
    return null;
  }
}

/** "Asha.Rao" can be "asha-rao" here. */
export const handleFrom = (text: string) =>
  text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "-")
    .replace(/([-_])[-_]+/g, "$1")
    .replace(/^[-_]+|[-_]+$/g, "")
    .slice(0, 30);

/** Fails with words a person can read. */
export async function ask<T>(path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiBase}/invites/${path}`, body === undefined ? { cache: "no-store" } : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw new Error("No connection. Check your internet and try again.");
  }
  const answer = (await response.json().catch(() => null)) as (T & { message?: string }) | null;
  if (response.ok && answer) return answer;
  throw new Error(response.status < 500 && typeof answer?.message === "string" ? answer.message : response.status === 503 && answer?.message ? answer.message : "That did not go through. Please try again in a minute.");
}
