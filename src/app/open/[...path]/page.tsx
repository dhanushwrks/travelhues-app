import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppButton } from "@/components/explore/actions";
import { ExploreShell } from "@/components/explore/shell";
import { explorePitch } from "@/lib/explore/pitches";

type Props = { params: Promise<{ path: string[] }> };

export const metadata: Metadata = { title: "Open in the app", robots: { index: false } };

/** Links the phone app sends out. The page itself opens in the app; here we only pass people on. */
const kinds: Record<string, { title: string; text: string }> = {
  "trip-invite": { title: "You are invited to a trip", text: "Open the Travelhues app to see the plan and join it." },
  join: { title: "Create with Travelhues", text: "Creators join in the Travelhues app." },
  u: { title: "This creator is in the app", text: "Open the Travelhues app to see their page and trips." },
  stories: { title: "This story is in the app", text: "Open the Travelhues app to read it." },
};

export default async function OpenPage({ params }: Props) {
  const { path } = await params;
  const kind = Object.hasOwn(kinds, path[0]) ? kinds[path[0]] : undefined;
  if (!kind) notFound();
  // Next hands the parts over still encoded or not, depending on the character: settle on encoded.
  const inApp = path.map((part) => encodeURIComponent(safeDecode(part))).join("/");
  return (
    <ExploreShell>
      <section className="p in">
        <div className="none">
          <h1 className="smaller">{kind.title}</h1>
          <p>{kind.text}</p>
          <div className="act">
            <a className="b" href={`travelhues://open/${inApp}`}>
              Open in the app
            </a>
            <AppButton pitch={explorePitch} className="b w">
              I do not have the app
            </AppButton>
          </div>
          <p>
            Or <Link href="/itineraries">read our trips here</Link>.
          </p>
        </div>
      </section>
    </ExploreShell>
  );
}

function safeDecode(part: string) {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}
