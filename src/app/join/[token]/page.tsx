import type { Metadata } from "next";

import { ExploreShell } from "@/components/explore/shell";
import { JoinFlow, type Country } from "@/components/partners/join-flow";
import { apiBase } from "@/lib/api";
import type { Invite } from "@/lib/join";
import "@/components/partners/partners.css";
import "@/components/partners/join.css";

// The address opens an account, so no other site and no search engine gets to see it.
export const metadata: Metadata = { title: "Set up your creator page", robots: { index: false }, referrer: "no-referrer" };

type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ instagram?: string | string[] }> };

async function read<T>(path: string): Promise<{ data: T | null; message: string }> {
  try {
    const response = await fetch(`${apiBase}${path}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    const body = (await response.json().catch(() => null)) as (T & { message?: string }) | null;
    if (response.ok) return { data: body, message: "" };
    if (response.status === 404 || response.status === 410) return { data: null, message: "closed" };
  } catch {
    // Said by the page.
  }
  return { data: null, message: "down" };
}

export default async function InvitePage({ params, searchParams }: Props) {
  const [{ token }, { instagram }] = await Promise.all([params, searchParams]);
  const [invite, countries] = await Promise.all([read<Invite>(`/invites/${encodeURIComponent(token)}`), read<Country[]>("/countries")]);
  return (
    <ExploreShell>
      <div className="pt">
        <JoinFlow token={token} invite={invite.data} down={invite.message === "down"} countries={countries.data ?? []} back={instagram === "yes" || instagram === "no" ? instagram : ""} />
      </div>
    </ExploreShell>
  );
}
