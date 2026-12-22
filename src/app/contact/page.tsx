import type { Metadata } from "next";

import { Bullets, InfoPage, Section, textLink } from "@/components/info-page";
import { loadBrandLinks } from "@/lib/remote";
import { businessName, contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Travelhues.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const links = await loadBrandLinks();
  const socials = [
    ["Instagram", links.instagramUrl],
    ["LinkedIn", links.linkedinUrl],
    ["YouTube", links.youtubeUrl],
  ].filter(([, url]) => url.startsWith("https://"));

  return (
    <InfoPage title="Contact" intro={contactEmail ? "Questions, corrections, partnerships and privacy requests all come to the same place." : "For questions, corrections, partnerships and privacy requests."}>
      {contactEmail ? (
        <Section title="Email">
          <p>
            <a href={`mailto:${contactEmail}`} className={textLink}>
              {contactEmail}
            </a>
          </p>
          <Bullets
            items={[
              "About a booking? Write to the site you booked on: they hold your payment and your ticket.",
              "To see or delete your data, write from the email of your account.",
              "Found a mistake in a guide? Send the link and what is wrong.",
            ]}
          />
        </Section>
      ) : null}
      <Section title={contactEmail ? "Elsewhere" : "Send us a message on"}>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map(([label, url]) => (
            <li key={label}>
              <a href={url} target="_blank" rel="noreferrer" className={textLink}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
      {businessName ? (
        <Section title="Business">
          <p>{businessName}</p>
        </Section>
      ) : null}
    </InfoPage>
  );
}
