import type { Metadata, Viewport } from "next";
import "./globals.css";
import { inter, manrope } from "./fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BookingPill } from "@/components/layout/BookingPill";
import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { RevealRoot } from "@/components/ui/RevealRoot";
import { CurrencyProvider } from "@/lib/currency";
import { SITE_URL, isPreview } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Digital Marketing Agency Sri Lanka | CHAJEE", template: "%s | CHAJEE" },
  description:
    "Grow your business with CHAJEE's digital marketing, Facebook ads, Google Ads, social media management and creative design services in Sri Lanka.",
  applicationName: "CHAJEE",
  robots: isPreview ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-LK" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables entrance animations only when JS runs; content stays visible otherwise. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <CurrencyProvider>
          <PreviewBanner />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BookingPill />
          <RevealRoot />
        </CurrencyProvider>
      </body>
    </html>
  );
}
