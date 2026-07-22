import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mike Angeliki, CPA — Bookkeeping & QuickBooks Advisory",
  description:
    "Straightforward bookkeeping, QuickBooks setup, payroll, and tax planning for small businesses. 5+ years keeping books balanced and founders focused on the work that matters.",
  keywords: [
    "bookkeeper",
    "QuickBooks ProAdvisor",
    "accountant",
    "small business accounting",
    "tax preparation",
    "payroll services",
  ],
  openGraph: {
    title: "Mike Angeliki, CPA — Bookkeeping & QuickBooks Advisory",
    description:
      "Straightforward bookkeeping, QuickBooks setup, payroll, and tax planning for small businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} font-body`}
      >
        {children}
      </body>
    </html>
  );
}
