import type { Metadata } from "next";
import Link from "next/link";

import { Bullets, InfoPage, Section, textLink } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Travelhues keeps about you, why, who else sees it and what you can do about it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy" intro="What Travelhues keeps about you, why, and who else sees it. Last updated 24 December 2026.">
      <Section title="What we keep">
        <Bullets
          items={[
            "Your account: name, email or phone number, photo, home airport, and what you write on your profile.",
            "Your trips: places, dates, who is coming, notes, bookings, booking codes, and the tickets you add.",
            "What you save, follow and send in messages.",
            "Creators: the details of your page, services and trips.",
            "When you connect Instagram while setting up a creator page: your account name, and how many followers, posts and usual likes you have, read once. For a YouTube channel you add: its name, subscribers and videos. We use them to decide on your page, and delete them with your account.",
            "When you ask us to call: your name, phone number, email, the time you chose and your note. We delete them 30 days after we have dealt with it, or after 90 days.",
            "When we email you an invite: your address and name, until the invite is used or runs out.",
            "Partner links you tap: which partner, from which screen, for which trip, and when.",
            "Technical records needed to run the service and stop misuse, such as your network address and errors.",
          ]}
        />
      </Section>
      <Section title="Why">
        <p>
          To plan your trip, keep your bookings in it, share it with the people you invite, keep
          accounts safe, and find and fix problems. We do not sell your personal information.
        </p>
      </Section>
      <Section title="Who else sees it">
        <Bullets
          items={[
            "People you invite to a trip see that trip, with its bookings and tickets.",
            "Companies that run the service for us: Supabase and Amazon Web Services store data, Vercel hosts this website, Resend sends our emails.",
            "Google Maps finds places and routes.",
            "Google’s Gemini answers when you ask the assistant, or when you ask us to read a ticket. It gets what you typed or the ticket you picked, at that moment only.",
            "Anyone the law requires us to give it to.",
          ]}
        />
      </Section>
      <Section title="Partner links">
        <p>
          A partner’s page opens only when you tap it. The link carries your search, such as the
          place, dates and number of people, and a random number. The partner cannot tell who you
          are from that number. We can match it to your tap, so we know which trip or creator a
          commission belongs to. Partners tell us that a booking was made and what we earned. On
          their site, their own privacy policy and cookies apply. More on{" "}
          <Link href="/affiliate-disclosure" className={textLink}>
            how we earn
          </Link>
          .
        </p>
      </Section>
      <Section title="Cookies">
        <p>This website uses cookies to keep you signed in and to remember what you have already seen as a guest.</p>
      </Section>
      <Section title="Your choices">
        <Bullets
          items={[
            "Change your profile and trips at any time. Take a person off a trip, and they no longer see it.",
            "Delete your account in the app or on this website: open your profile or account settings and choose Delete account. Your profile, trips, bookings, files and posts are removed. Records of finished orders stay, without your name.",
            "Ask us for a copy of your data, or to correct it. If you cannot sign in, ask us to delete it.",
          ]}
        />
        <p>
          Write to us through the{" "}
          <Link href="/contact" className={textLink}>
            contact page
          </Link>
          . If this policy changes, the new version appears here with its date.
        </p>
      </Section>
    </InfoPage>
  );
}
