import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "./FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.loadzyinfra.in"),

  title: {
    default: "LOADZY | Truck Booking & Transport Services in India",
    template: "%s | LOADZY",
  },

  description:
    "Book trucks and transport services for goods transport, freight, part load, full load, house shifting and commercial transportation across India.",

  keywords: [
    "truck booking",
    "truck booking online",
    "truck transport",
    "goods transport",
    "goods transportation",
    "freight transport",
    "transport service",
    "part load transport",
    "full load transport",
    "house shifting",
    "commercial transport",
    "mini truck booking",
    "LOADZY",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "LOADZY | Truck Booking & Transport Services in India",
    description:
      "Book trucks and transport services for goods transport, freight, part load, full load, house shifting and commercial transportation across India.",
    url: "https://www.loadzyinfra.in",
    siteName: "LOADZY",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "LOADZY - Truck Booking and Transport Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "LOADZY | Truck Booking & Transport Services in India",
    description:
      "Book trucks and transport services for goods transport, freight, part load, full load, house shifting and commercial transportation across India.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
