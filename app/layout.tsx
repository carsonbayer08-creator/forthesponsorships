import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://forthesponsorships.com"),
  title: {
    default:
      "forthesponsorships — Strategic partnerships with the largest injury law firm in America",
    template: "%s · forthesponsorships",
  },
  description:
    "Curated sponsorships across conferences, networking, and digital from Morgan & Morgan and The League. 55,000 attorneys. 1,000+ daily referrals. Real access to plaintiff law decision-makers.",
  openGraph: {
    title:
      "forthesponsorships — Strategic partnerships with Morgan & Morgan and The League",
    description:
      "Curated sponsorships across conferences, networking, and digital. Real access to plaintiff law decision-makers.",
    url: "https://forthesponsorships.com",
    siteName: "forthesponsorships",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
