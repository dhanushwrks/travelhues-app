import { mediaUrl } from "@/lib/api";

const stockCoverIds = [
  "photo-1469854523086-cc02fe5d8800",
  "photo-1476514525535-07fb3b4ae5f1",
  "photo-1508009601955-d7d7aa50cc20",
  "photo-1528181304800-259b08848526",
  "photo-1552465011-bca4d1a0f2c5",
  "photo-1488646953015-85db4bca76b5",
  "photo-1530789253388-582c481c54b0",
  "photo-1501785888041-af3ef285b470",
] as const;

export function stockCoverUrl(seed: string, w = 1200, h = 675) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const id = stockCoverIds[hash % stockCoverIds.length];
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

/** Prefer a working remote cover; empty and broken `/media/...` paths use stock. */
export function resolveCoverUrl(coverUrl: string | undefined, seed: string) {
  const cover = (coverUrl ?? "").trim();
  if (!cover || cover.startsWith("/media/")) return stockCoverUrl(seed);
  const resolved = mediaUrl(cover);
  return resolved || stockCoverUrl(seed);
}
