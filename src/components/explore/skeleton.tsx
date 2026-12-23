"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import "./explore.css";

const Bone = ({ w, h, round = 40 }: { w: string; h: number | string; round?: number }) => <div className="bone" style={{ width: w, height: h, borderRadius: round }} />;

/** What the public pages show while their data loads: the same header, colours and shapes. */
export function ExploreSkeleton() {
  const pathname = usePathname();
  const home = pathname === "/";
  const list = home || /^\/(itineraries|places)$/.test(pathname);
  return (
    <div className="web" role="status" aria-label="Loading">
      <header className="site-head">
        <div className="in">
          <Link href="/" aria-label="Travelhues home">
            <Image src="/explore/logo.png" alt="Travelhues" width={614} height={152} priority />
          </Link>
          <div className="wait-nav">
            <Bone w="124px" h={44} />
          </div>
        </div>
      </header>
      {home ? (
        <div className="hero">
          <div className="in bones">
            <Bone w="min(100%, 460px)" h="clamp(84px, 12vw, 150px)" round={28} />
            <Bone w="min(100%, 520px)" h={22} />
            <Bone w="min(100%, 640px)" h={66} />
            <Bone w="min(100%, 400px)" h={44} />
          </div>
        </div>
      ) : null}
      <section className={list ? "in p bones" : "in bones one"}>
        <Bone w="min(80%, 520px)" h="clamp(38px, 5vw, 60px)" round={20} />
        {list ? (
          <div className="grid">
            {[0, 1, 2].map((item) => (
              <div key={item} className="trip">
                <Bone w="100%" h="auto" round={0} />
                <div>
                  <Bone w="78%" h={26} />
                  <Bone w="52%" h={16} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <Bone w="min(60%, 320px)" h={20} />
            <Bone w="100%" h="clamp(230px, 37vw, 470px)" round={36} />
            <Bone w="min(100%, 620px)" h={18} />
            <Bone w="min(92%, 560px)" h={18} />
          </>
        )}
      </section>
    </div>
  );
}
