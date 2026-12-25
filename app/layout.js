import { siteUrl } from "@/data/siteConfig";
import "./globals.css";
import "./brand-theme.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Brisco | Premium Calibrated Plywood",
    template: "%s | Brisco",
  },
  description:
    "Brisco manufactures premium calibrated plywood for furniture, interiors, commercial projects, and construction with strength, precision, and lasting durability.",
  keywords: [
    "plywood",
    "calibrated plywood",
    "BWR plywood",
    "plywood manufacturer",
    "furniture plywood",
    "interior plywood",
    "commercial plywood",
    "Brisco",
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: "Brisco | Premium Calibrated Plywood",
    description:
      "Premium plywood solutions for furniture, interiors, and construction built with strength, precision, and trust.",
    url: siteUrl,
    siteName: "Brisco",
    images: [
      "/images/plywood_banner_img.webp",
    ],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-YTBXV8ZB7B";

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Header />
        <main className="page-shell">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
      <GoogleAnalytics gaId={gaId} />
    </html>
  );
}
