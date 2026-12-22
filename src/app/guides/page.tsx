import type { Metadata } from "next";
import Link from "next/link";

import { InfoPage } from "@/components/info-page";
import { publicGuides, type Guide } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides",
  description: "Short, checked guides to Thailand and Vietnam for travellers from India.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  const guides = publicGuides();
  const groups = guides.reduce((all, guide) => {
    all.set(guide.group, [...(all.get(guide.group) ?? []), guide]);
    return all;
  }, new Map<string, Guide[]>());

  return (
    <InfoPage
      title="Guides"
      intro="Written for people travelling from India. Every guide names its sources and the day we checked them."
    >
      {guides.length === 0 ? <p className="text-base">The first guides are on their way.</p> : null}
      {[...groups].map(([group, list]) => (
        <section key={group} className="grid gap-1">
          <h2 className="font-display text-xl">{group}</h2>
          <ul className="divide-y divide-border">
            {list.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guides/${guide.slug}`} className="grid gap-1 py-4 hover:text-primary">
                  <span className="text-lg font-medium">{guide.title}</span>
                  <span className="text-base leading-6 text-muted-foreground">{guide.summary}</span>
                  {guide.reviewedOn ? null : <span className="text-sm font-medium text-primary">Draft, waiting for review</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </InfoPage>
  );
}
