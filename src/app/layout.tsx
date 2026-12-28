import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FooterWrapper from "@/libs/FooterWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Access Finmart",
  description: "A new generation loan access method",
  other: {
    "business-profile-verification":
      "kgXnAwQssBprX0SLb7edAU74LFTI-aCRFC-KEneK_TU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body
        className="antialiased text-gray-900 bg-gradient-to-r from-[#f5f0f0] via-[#ffffff] to-[#f5f0f0] min-h-screen flex flex-col"
      >
        <Navbar />

        <main className="flex-1">{children}</main>

        <FooterWrapper />
      </body>
    </html>
  );
}
