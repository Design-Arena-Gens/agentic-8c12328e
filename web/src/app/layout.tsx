import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { NavigationChrome } from "@/components/navigation/navigation";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { BRAND } from "@/lib/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${BRAND.businessName} · ${BRAND.location}`,
  description: BRAND.summary,
  openGraph: {
    title: `${BRAND.businessName} · ${BRAND.location}`,
    description: BRAND.summary,
    type: "website",
    images: [
      {
        url: BRAND.heroImage,
        width: 1200,
        height: 630,
      },
    ],
  },
  metadataBase: new URL("https://agentic-8c12328e.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="smooth-scroll">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="relative min-h-screen bg-[var(--background)]">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(240,166,75,0.18),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(107,78,255,0.18),transparent_58%),radial-gradient(circle_at_50%_90%,rgba(127,209,200,0.12),transparent_60%)]" />
          <NavigationChrome />
          <main className="mx-auto mt-4 w-full max-w-5xl px-4 pb-24 sm:pb-16">
            {children}
          </main>
          <FloatingWhatsApp />
        </div>
      </body>
    </html>
  );
}
