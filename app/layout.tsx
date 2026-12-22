import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Forum,
  Libre_Baskerville,
  Montserrat,
  Parisienne,
  Playfair_Display,
} from "next/font/google";
import { AgentationOverlay } from "@/components/AgentationOverlay";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const forum = Forum({
  variable: "--font-forum",
  subsets: ["latin"],
  weight: ["400"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const parisienne = Parisienne({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});

function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    process.env.CF_PAGES_URL,
    process.env.URL,
    process.env.RAILWAY_PUBLIC_DOMAIN,
    process.env.RENDER_EXTERNAL_URL,
  ];

  for (const raw of candidates) {
    const value = raw?.trim();
    if (!value) continue;
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
  }

  return "http://localhost:3000";
}

const siteUrl = resolveSiteUrl();
const isHttps = siteUrl.startsWith("https://");
const ogTitle = "Abhishek & Anaya — Engagement Invitation";
const ogDescription =
  "Join us to celebrate the engagement of Abhishek & Anaya on 1 January 2027 at Sri Narayana Vanam. Your presence and blessings mean the world to us.";
const ogImagePath = "/images/og-engagement.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: ogTitle,
  description: ogDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: "/",
    siteName: "Southern Serenade",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: ogImagePath,
        ...(isHttps ? { secureUrl: ogImagePath } : {}),
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Abhishek and Anaya smiling together beneath marigold garlands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: ogDescription,
    images: [
      {
        url: ogImagePath,
        alt: "Abhishek and Anaya smiling together beneath marigold garlands",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${forum.variable} ${cormorantGaramond.variable} ${playfairDisplay.variable} ${parisienne.variable} ${montserrat.variable} ${libreBaskerville.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#EBDCB9] text-[#352520] selection:bg-[#731924]/15 selection:text-[#731924]">
        {children}
        <AgentationOverlay />
      </body>
    </html>
  );
}
