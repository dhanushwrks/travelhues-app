import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { ExploreShell } from "@/components/explore/shell";
import { ask } from "@/lib/join";
import "@/components/partners/partners.css";
import "@/components/partners/join.css";

export const metadata: Metadata = { title: "Connect Instagram", robots: { index: false }, referrer: "no-referrer" };

type Props = { searchParams: Promise<{ code?: string | string[]; state?: string | string[] }> };

/** Where Instagram sends a creator back. The API reads their numbers once; then the join page goes on. */
export default async function InstagramPage({ searchParams }: Props) {
  const { code, state } = await searchParams;
  let to = "";
  try {
    const done = await ask<{ token: string; connected: boolean }>("instagram/finish", { code, state });
    to = `/join/${done.token}?instagram=${done.connected ? "yes" : "no"}`;
  } catch {
    // Said below.
  }
  if (to) redirect(to);
  return (
    <ExploreShell>
      <div className="pt">
        <section className="p in">
          <div className="jn-closed">
            <h1>That took too long</h1>
            <p>Open the link in your invite email and connect Instagram again. What you filled in is still there if you use the same browser tab.</p>
          </div>
        </section>
      </div>
    </ExploreShell>
  );
}
