import type { Metadata } from "next";

import { Bullets, InfoPage, Section } from "@/components/info-page";
import { disclosure } from "@/lib/site";

export const metadata: Metadata = {
  title: "How we earn",
  description: disclosure,
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <InfoPage title="How we earn" intro={disclosure}>
      <Section title="How a partner link works">
        <Bullets
          items={[
            "When a flight, a stay, an activity or something else in your trip is still open, we show sites that sell it.",
            "You tap one, and their page opens. You see their price and pay them, not us.",
            "If that site has an agreement with us and you book, it pays us a part of its own earnings. Your price stays the same.",
          ]}
        />
      </Section>
      <Section title="Where you see it">
        <p>
          A note stands next to any partner link that can earn us money. A partner without that note
          pays us nothing.
        </p>
      </Section>
      <Section title="What it does not change">
        <Bullets
          items={[
            "What we put in your plan is chosen for the place and the day, not for a commission.",
            "You can always book somewhere else and add the ticket to your trip.",
            "We link to official government sites for visas and entry forms, and earn nothing from them.",
          ]}
        />
      </Section>
      <Section title="What the partner learns">
        <p>
          The link carries your search, such as the place, the dates and how many people, and a
          random number that tells us a booking came from Travelhues. It does not carry your name,
          email or phone number. On their site, their own privacy policy applies.
        </p>
      </Section>
      <Section title="Creators">
        <p>
          Creators can add their own links and services to their trips. They may earn from those,
          and they have to say so.
        </p>
      </Section>
    </InfoPage>
  );
}
