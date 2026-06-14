import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Storey Plumbing | Abilene, TX Plumber — 24/7 Emergency Repair · (325) 268-7568",
  description:
    "Storey Plumbing — your trusted Abilene, TX plumber. Water heaters, sewer & water line replacement, drain cleaning and 24/7 emergency repair. Free estimates, senior & military discounts. If I can't fix it, it can't be fixed!",
  keywords: [
    "Abilene plumber",
    "plumber Abilene TX",
    "24 hour plumber Abilene",
    "water heater repair Abilene",
    "sewer line replacement Abilene",
    "Storey Plumbing",
  ],
  openGraph: {
    title: "Storey Plumbing | Abilene, TX Plumber — 24/7 Emergency Repair",
    description:
      "Full-service plumbing for the greater Abilene area. Free estimates, work guaranteed, senior & military discounts.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
