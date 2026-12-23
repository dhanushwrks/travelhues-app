import type { Metadata } from "next";
import Link from "next/link";

import { Bullets, InfoPage, Section, textLink } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Terms",
  description: "The rules for using Travelhues, on the web and in the app.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <InfoPage title="Terms" intro="The rules for using Travelhues, on the web and in the app. Last updated 22 December 2026.">
      <Section title="Using Travelhues">
        <Bullets
          items={[
            "Give correct details for your account, and keep your sign-in to yourself.",
            "Use it lawfully. Do not break in, overload it, or copy it in bulk.",
            "Add only photos, tickets and text that you may share. They stay yours. You let us store and show them so the service works.",
          ]}
        />
      </Section>
      <Section title="Plans and guides are help, not a promise">
        <p>
          Travel times, opening hours, entry rules and cost estimates can change or be wrong, and so
          can answers from the assistant. Check the official site before you book or fly. Each
          traveller is responsible for their own passport, visa and insurance.
        </p>
      </Section>
      <Section title="Booking with partners">
        <p>
          We do not sell travel. When you book on a partner’s site, your contract is with them:
          price, payment, changes, refunds and the trip itself are between you and them. We may earn
          a commission.{" "}
          <Link href="/affiliate-disclosure" className={textLink}>
            How we earn
          </Link>
          .
        </p>
      </Section>
      <Section title="Creators">
        <p>
          Creators are responsible for what they publish and offer. They must be honest about paid
          links and may not invent reviews or results.
        </p>
      </Section>
      <Section title="Ending it">
        <p>
          You can stop at any time and delete your account in your account settings. Orders that are
          paid but not finished have to be completed or refunded first. We can close an account that
          breaks these terms. If the terms change, the new version appears here with its date.
          Questions go to the{" "}
          <Link href="/contact" className={textLink}>
            contact page
          </Link>
          .
        </p>
      </Section>
    </InfoPage>
  );
}
