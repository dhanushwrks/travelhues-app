import type { ReactNode } from "react";

import { BackLink } from "@/components/back-link";
import { SiteFooter } from "@/components/site-footer";

/** The frame of every page that is there to be read: about, legal, guides. */
export function InfoPage({
  title,
  intro,
  back = "/",
  children,
}: {
  title: string;
  intro?: ReactNode;
  back?: string;
  children: ReactNode;
}) {
  return (
    <div className="h-full overflow-y-auto">
      <article className="mx-auto grid w-full max-w-2xl gap-8 px-5 pt-6">
        <header className="grid gap-3">
          <BackLink href={back} className="-ml-3" />
          <h1 className="font-display text-3xl leading-tight text-balance sm:text-4xl">{title}</h1>
          {intro ? <div className="text-lg leading-8 text-muted-foreground">{intro}</div> : null}
        </header>
        {children}
      </article>
      <div className="mx-auto w-full max-w-2xl">
        <SiteFooter />
      </div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 text-base leading-7">
      <h2 className="font-display text-xl">{title}</h2>
      {children}
    </section>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid list-disc gap-2 pl-5 marker:text-primary">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export const textLink = "font-medium text-primary underline underline-offset-4";
