import Image from "next/image";

import { appStore, playStore } from "@/lib/site";

/** A QR code for each phone. They open /get/android and /get/ios, which know where the app is today. */
export function AppCodes() {
  return (
    <ul>
      <Code name="Android" file="qr-android" href="/get/android" note={playStore ? "Open Google Play" : "In testing, by invite"} open={!!playStore} />
      <Code name="iPhone" file="qr-ios" href="/get/ios" note={appStore ? "Open the App Store" : "Coming after Android"} open={!!appStore} />
    </ul>
  );
}

function Code({ name, file, href, note, open }: { name: string; file: string; href: string; note: string; open: boolean }) {
  return (
    <li>
      <Image src={`/partners/${file}.png`} alt={`QR code for the ${name} app`} width={168} height={168} unoptimized />
      <b>{name}</b>
      {open ? <a href={href}>{note}</a> : <span>{note}</span>}
    </li>
  );
}
