import type { Metadata } from "next";

import { TripInviteOpen } from "@/components/trip-invite-open";
import { apiBase } from "@/lib/api";

export const metadata: Metadata = {
  title: "Trip invite",
};

type InviteCard = {
  title: string;
  destination: string;
  role: string;
  expired: boolean;
  full: boolean;
  appUrl: string;
};

export default async function TripInvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const response = await fetch(`${apiBase}/trip-invites/${token}/card`, { cache: "no-store" });
  if (!response.ok) {
    return (
      <div className="mx-auto grid w-full max-w-md gap-3 px-5 pt-10">
        <h1 className="font-display text-3xl">Invite not found</h1>
        <p className="text-sm leading-6 text-muted-foreground">Ask for a new link to this trip.</p>
      </div>
    );
  }
  const card = (await response.json()) as InviteCard;
  return (
    <div className="h-full overflow-y-auto">
      <TripInviteOpen
        token={token}
        appUrl={card.appUrl}
        title={card.title}
        destination={card.destination}
        role={card.role}
        expired={card.expired}
        full={card.full}
      />
    </div>
  );
}
