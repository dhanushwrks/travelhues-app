import type { MetadataRoute } from "next";

import { publicGuides } from "@/lib/guides";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const guides = publicGuides();
  return [
    ...["", "/about", "/contact", "/affiliate-disclosure", "/privacy", "/terms"].map((path) => ({ url: `${siteUrl}${path}` })),
    ...(guides.length > 0 ? [{ url: `${siteUrl}/guides` }] : []),
    ...guides.map((guide) => ({ url: `${siteUrl}/guides/${guide.slug}`, lastModified: guide.checkedOn })),
  ];
}
