import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { siteUrl } from "@/lib/site";
import { restoreThemeScript } from "@/lib/theme";
import { ReservationProvider } from "@/components/reservations/reservation-provider";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import "./globals.css";
import "./editorial.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "JOUKH — A Taste Beyond Ordinary",
    template: "%s | JOUKH",
  },
  description:
    "Rooted in tradition. Made for today. Discover the warmth of Indian hospitality and the soul of authentic flavour at JOUKH.",
  applicationName: "JOUKH",
  authors: [{ name: "JOUKH" }],
  creator: "JOUKH",
  publisher: "JOUKH",
  keywords: [
    "JOUKH",
    "Indian restaurant",
    "Indian cuisine",
    "Indian food",
    "curries",
    "biryani",
    "grilled food",
  ],
  alternates: {
    canonical: siteUrl.href,
  },
  openGraph: {
    title: "JOUKH — A Taste Beyond Ordinary",
    description:
      "Rooted in tradition. Made for today. Discover the warmth of Indian hospitality and the soul of authentic flavour at JOUKH.",
    url: siteUrl.href,
    siteName: "JOUKH",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: new URL("images/hero.webp", siteUrl).href,
        alt: "JOUKH Indian Restaurant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JOUKH — A Taste Beyond Ordinary",
    description:
      "Rooted in tradition. Made for today. Discover the warmth of Indian hospitality and the soul of authentic flavour at JOUKH.",
    images: [new URL("images/hero.webp", siteUrl).href],
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "https://joukhrestaurant.com/newsite/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "https://joukhrestaurant.com/newsite/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "https://joukhrestaurant.com/newsite/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "https://joukhrestaurant.com/newsite/favicon.ico",
    apple: [{ url: "https://joukhrestaurant.com/newsite/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "https://joukhrestaurant.com/newsite/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#100e0d",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreThemeScript }} />
      </head>
      <body>
        <ReservationProvider>
          <div className="site-shell" id="site-top">
            <div className="site-gradient-background" aria-hidden="true" />
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </ReservationProvider>
      </body>
    </html>
  );
}
