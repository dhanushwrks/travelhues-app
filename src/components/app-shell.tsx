"use client";

import { usePathname } from "next/navigation";
import { createContext } from "react";

import { AppNav } from "@/components/bottom-nav";
import { ContentFrame } from "@/components/content-frame";
import { isExplorePath } from "@/lib/explore/paths";

/** True on the public pages, which have their own look. */
export const PublicPage = createContext(false);

export function AppShell({
  children,
  role,
  signedIn,
  username = "",
}: {
  children: React.ReactNode;
  role: "tcc" | "traveler";
  signedIn: boolean;
  username?: string;
}) {
  const pathname = usePathname();
  if (isExplorePath(pathname, signedIn)) return <PublicPage value={true}>{children}</PublicPage>;
  return (
    <div className="flex h-dvh w-full overflow-clip bg-background text-foreground md:flex-row">
      <AppNav role={role} placement="rail" username={username} />
      <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
        <ContentFrame>{children}</ContentFrame>
        <AppNav role={role} placement="bar" username={username} />
      </div>
    </div>
  );
}
