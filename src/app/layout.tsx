import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toyama Sushi & Wok | Buffet-ravintola Ii",
  description: "Toyama Sushi & Wok on aasialainen buffet-ravintola Iissä. Tuoretta sushia, wok-ruokia ja paljon muuta. Sorosentie 2, 91100 Ii. Puh. 044 989 3215.",
  keywords: ["sushi", "wok", "buffet", "ravintola", "Ii", "aasialainen ravintola", "Toyama", "sushi buffet", "lounas Ii"],
  authors: [{ name: "Toyama Sushi & Wok" }],
  openGraph: {
    title: "Toyama Sushi & Wok | Buffet-ravintola Ii",
    description: "Tuoretta sushia ja wok-ruokia buffetista. Sorosentie 2, 91100 Ii. Avoinna ma–pe 10:30–20:00.",
    url: "https://www.toyamasushiwok.fi",
    siteName: "Toyama Sushi & Wok",
    locale: "fi_FI",
    type: "website",
    images: [
      {
        url: "/ravintola-sushi.jpg",
        width: 1200,
        height: 630,
        alt: "Toyama Sushi & Wok — sushi-tiski",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.toyamasushiwok.fi",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
