/** Drawings from public/explore, and photos that creators host elsewhere. Decorative: the words next to it say what it is. */
export function Picture({ src, eager = false, className }: { src: string; eager?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- drawings are SVG and photos come from many hosts
  return <img src={src} alt="" className={className} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

export function Face({ src, name }: { src: string; name: string }) {
  return <span className="av">{src ? <Picture src={src} /> : <span className="initial">{name.slice(0, 1)}</span>}</span>;
}
