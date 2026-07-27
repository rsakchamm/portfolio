import type { Metadata } from "next";
import "./globals.css";
import LenisProvider  from "@/components/ui/LenisProvider";
import Cursor         from "@/components/ui/Cursor";
import LoadingScreen  from "@/components/ui/LoadingScreen";
import CookieBanner  from "@/components/ui/CookieBanner";
import ConditionalFooter from "@/components/layout/ConditionalFooter";

export const metadata: Metadata = {
  title: "Sakcham Raj — Freelance Marketer",
  description:
    "I design digital experiences and marketing systems that turn attention into lasting business growth.",
  openGraph: {
    title: "Sakcham Raj — Freelance Marketer",
    description: "Built Better.",
    url: "https://sakchamraj.com",
    siteName: "Sakcham Raj",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,400;0,900;1,400;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LoadingScreen />
        <CookieBanner />
        <Cursor />
        <LenisProvider>
          {children}
          <ConditionalFooter />
        </LenisProvider>
      </body>
    </html>
  );
}
