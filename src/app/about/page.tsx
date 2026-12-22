import type { Metadata } from "next";
import Link from "next/link";

import { Bullets, InfoPage, Section, textLink } from "@/components/info-page";
import { businessName } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Travelhues helps people from India plan a trip and keep every booking in one place.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InfoPage
      title="Plan the trip. Keep every booking together."
      intro="Travelhues is a trip planner for people travelling from India, on the web and as an app for Android."
    >
      <Section title="What it does">
        <Bullets
          items={[
            "Builds a day-by-day plan from where you want to go, when, and who is coming.",
            "Keeps flights, stays, activities and tickets in that plan, next to the day you need them.",
            "Lists what to sort out before you go, like entry rules, money and a phone connection, with links to the official sites.",
            "Lets the people you travel with see the plan and add to it.",
            "Shows trips made by travel creators, which you can use as a starting point.",
          ]}
        />
      </Section>
      <Section title="Where bookings happen">
        <p>
          We do not sell flights, rooms or tours. When something in your plan is still open, we show
          partners that sell it. You see their live prices and pay on their site. Some of them pay
          us a commission: <Link href="/affiliate-disclosure" className={textLink}>how we earn</Link>.
        </p>
      </Section>
      <Section title="What we do not do">
        <Bullets
          items={[
            "We do not copy prices or reviews from partners. They change, so you see them at the source.",
            "We do not invent ratings.",
            "We do not open a partner’s page unless you tap it.",
          ]}
        />
      </Section>
      <Section title="Sample profiles">
        <p>
          Travelhues is new. Some creator profiles were made by us to show how the site works. They
          are marked “Sample profile”, and the people in them are not real.
        </p>
      </Section>
      {businessName ? (
        <Section title="Who runs it">
          <p>Travelhues is run by {businessName}.</p>
        </Section>
      ) : null}
      <p className="text-base leading-7">
        Something wrong or missing? <Link href="/contact" className={textLink}>Tell us</Link>.
      </p>
    </InfoPage>
  );
}
