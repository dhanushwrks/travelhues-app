import type { Metadata, Viewport } from "next";

import { AppAuthHandoff } from "@/components/app-auth-handoff";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Travelhues",
    template: "%s · Travelhues",
  },
  description: "Day-by-day travel itineraries with a map, times and what to book.",
  applicationName: "Travelhues",
  openGraph: { siteName: "Travelhues", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f0eeea",
  colorScheme: "only light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>
        {/* Google sign-in in the phone app returns to this site. Hand it back to the app before anything loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(location.hash.indexOf('access_token=')!==-1){location.replace('io.supabase.travelhues://login-callback/'+location.hash)}",
          }}
        />
        <AppAuthHandoff />
        {children}
      </body>
    </html>
  );
}
