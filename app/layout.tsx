import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A3D91",
};

export const metadata: Metadata = {
  title: "A to Z Travels — Your Complete Travel Booking Partner",
  description:
    "A to Z Travels offers flights, train tickets, bus bookings, hotel reservations, visa assistance, passport services, travel insurance, Umrah & Hajj packages, and holiday packages. Call +91 73048 46317.",
  keywords: [
    "travel agency India",
    "flight booking",
    "train ticket booking",
    "visa assistance",
    "passport assistance",
    "Umrah Hajj packages",
    "hotel booking",
    "travel insurance",
    "A to Z Travels",
  ],
  authors: [{ name: "A to Z Travels" }],
  creator: "A to Z Travels",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "A to Z Travels — Your Complete Travel Booking Partner",
    description:
      "Flights • Trains • Buses • Hotels • Visa • Passport • Travel Insurance • Complete Travel Solutions. Contact: +91 73048 46317",
    siteName: "A to Z Travels",
  },
  twitter: {
    card: "summary_large_image",
    title: "A to Z Travels — Your Complete Travel Booking Partner",
    description:
      "Flights • Trains • Buses • Hotels • Visa • Passport • Travel Insurance • Complete Travel Solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} overflow-x-hidden`}>
      <body className="font-sans antialiased bg-background text-gray-900 overflow-x-hidden w-full">
        {children}
      </body>
    </html>
  );
}
