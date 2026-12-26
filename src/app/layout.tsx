import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  applicationName: SITE_CONFIG.name,
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Explore 33+ fast, free online tools on ToolVista: PDF Invoice Maker, Merge PDF, EMI Calculator, Image Compressor, Passport Photo & Dev Utilities.",
  keywords: [
    "toolvista",
    "tool vista",
    "online tools",
    "free online tools",
    "invoice generator",
    "pdf split and merge online",
    "age and bmi calculator",
    "emi calculator",
    "paypal fee calculator",
    "stripe fee calculator",
    "passport photo maker",
    "visa photo maker",
    "image compressor",
    "image to pdf",
    "qr code generator",
    "yt thumbnail",
    "typing speed test",
    "json to csv",
    "regex tester",
    "jwt decoder",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description:
      "33+ browser-native online tools: PDF Invoice Maker, Merge & Split PDF, EMI & Loan Calculator, PayPal/Stripe Fee Calculator, Passport Photo Maker, Image Compressor, and Dev Utilities.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description:
      "33+ fast, local-first browser calculators, PDF/image tools, and developer utilities.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { publisherId } = SITE_CONFIG.adsense;


  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {publisherId && <meta name="google-adsense-account" content={publisherId} />}
        {SITE_CONFIG.adsense.enableLiveAds && <script async crossOrigin="anonymous" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`} />}
      </head>
      <body className="min-h-screen flex flex-col font-sans">

        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[110] focus:bg-white focus:p-3 focus:text-black">Skip to content</a>
          <Navbar />
          <CommandPalette />
          <main id="main" tabIndex={-1} className="flex-1">{children}</main>
          <Footer />
          <CookieBanner />
        </Providers>
      </body>
    </html>
  );
}
