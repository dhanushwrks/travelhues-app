import Link from "next/link";

import { publicGuides } from "@/lib/guides";

export function SiteFooter() {
  const links = [
    ["About", "/about"],
    ...(publicGuides().length > 0 ? [["Guides", "/guides"]] : []),
    ["Contact", "/contact"],
    ["How we earn", "/affiliate-disclosure"],
    ["Privacy", "/privacy"],
    ["Terms", "/terms"],
  ];
  return (
    <footer className="mt-12 border-t border-border px-5 pt-6 pb-4">
      <ul className="flex flex-wrap gap-x-6 gap-y-1">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="inline-block py-2 text-sm text-muted-foreground hover:text-foreground">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
