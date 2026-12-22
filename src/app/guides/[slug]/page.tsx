import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bullets, InfoPage, Section, textLink } from "@/components/info-page";
import { apiBase } from "@/lib/api";
import { publicGuides, type GuideLink } from "@/lib/guides";
import { disclosure } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return publicGuides().find((guide) => guide.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await find(params);
  if (!guide) return { title: "Guide" };
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/guides/${guide.slug}` },
    robots: guide.reviewedOn ? undefined : { index: false },
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = await find(params);
  if (!guide) notFound();

  return (
    <InfoPage title={guide.title} intro={guide.summary} back="/guides">
      {guide.reviewedOn ? null : (
        <p className="rounded-2xl bg-secondary px-4 py-3 text-base">
          Draft. This guide stays off the live site until someone has reviewed it.
        </p>
      )}
      {guide.sections.map((section) => (
        <Section key={section.title} title={section.title}>
          {section.text ? <p>{section.text}</p> : null}
          {section.list ? <Bullets items={section.list} /> : null}
        </Section>
      ))}
      {guide.links.length > 0 ? (
        <section className="grid gap-3 rounded-3xl bg-secondary p-5">
          <h2 className="font-display text-xl">Book it</h2>
          <p className="text-sm leading-6 text-muted-foreground">
            {disclosure}{" "}
            <Link href="/affiliate-disclosure" className="underline underline-offset-4">
              How we earn
            </Link>
          </p>
          <ul className="grid gap-2">
            {guide.links.map((link) => (
              <li key={link.label}>
                <a
                  href={partnerHref(link, guide.slug)}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="flex min-h-12 items-center justify-between gap-4 rounded-2xl bg-card px-4 py-2 text-base font-medium hover:text-primary"
                >
                  <span>{link.label}</span>
                  <span className="shrink-0 text-sm font-normal text-muted-foreground">{link.on}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <Section title="Sources">
        <Bullets
          items={guide.sources.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className={textLink}>
              {source.label}
            </a>
          ))}
        />
        <p className="text-sm text-muted-foreground">
          Checked on {new Date(guide.checkedOn).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}. Hours,
          prices and rules change, so look at the source before you go.
        </p>
      </Section>
    </InfoPage>
  );
}

/** Goes through our server, which counts the tap and adds the partner's own link. */
function partnerHref({ partner, words, place, destination }: GuideLink, slug: string) {
  const query = new URLSearchParams({ destination, surface: `guide:${slug}`.slice(0, 40) });
  // The partners search on these words alone, so the place has to be in them.
  if (words) query.set("words", place ? `${place} ${words}` : words);
  if (place) query.set("place", place);
  return `${apiBase}/r/go/${partner}?${query}`;
}
