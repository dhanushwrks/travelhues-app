import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import { cookies } from "next/headers";

import { AppAuthHandoff } from "@/components/app-auth-handoff";
import { AppShell } from "@/components/app-shell";
import { PwaRegister } from "@/components/pwa-register";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Travelhues",
    template: "%s · Travelhues",
  },
  description: "Plan your trip day by day and keep every booking in one place.",
  applicationName: "Travelhues",
  openGraph: { siteName: "Travelhues", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
  appleWebApp: {
    capable: true,
    title: "Travelhues",
    statusBarStyle: "default",
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e12e2f",
  colorScheme: "only light",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const jar = await cookies();
  const roleValue = jar.get("th_role")?.value;
  const role = roleValue === "admin" ? "admin" : roleValue === "tcc" ? "tcc" : "traveler";
  const username = jar.get("th_username")?.value ?? "";

  return (
    <html
      lang="en"
      className={`${sora.variable} h-dvh overflow-clip antialiased`}
    >
      <body className="h-dvh overflow-clip bg-background font-sans text-foreground">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(location.hash.indexOf('access_token=')!==-1){location.replace('io.supabase.travelhues://login-callback/'+location.hash)}",
          }}
        />
        <AppAuthHandoff />
        <PwaRegister />
        {role === "admin" ? (
          children
        ) : (
          <AppShell role={role} signedIn={jar.has("th_access")} username={username}>
            {children}
          </AppShell>
        )}
      </body>
    </html>
  );
}
