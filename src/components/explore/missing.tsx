import Link from "next/link";

import { ExploreShell } from "@/components/explore/shell";

export function Missing() {
  return (
    <ExploreShell>
      <section className="p in">
        <div className="none">
          <h1 className="smaller">That page is not here</h1>
          <p>The trip may have moved, or its creator took it down.</p>
          <Link className="b" href="/itineraries">
            See all trips
          </Link>
        </div>
      </section>
    </ExploreShell>
  );
}
