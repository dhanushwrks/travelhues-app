"use client";

import { usePathname } from "next/navigation";

export function ContentFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const immersive = pathname === "/hues" || pathname === "/glimpse";

  return (
    <div className={`flex min-h-0 flex-1 flex-col ${immersive ? "" : "md:px-4 md:py-4"}`}>
      <div
        className={`min-h-0 w-full flex-1 overflow-hidden bg-card ${
          immersive ? "h-full" : "mx-auto max-w-6xl md:rounded-3xl md:shadow-[var(--shadow-soft)]"
        }`}
      >
        {/* Re-keyed per route so every page eases in. Immersive feeds only fade, to keep video steady. */}
        <div
          key={pathname}
          className={`h-full ${immersive ? "page-enter-fade" : "page-enter max-md:[&>*]:!pb-28"}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
