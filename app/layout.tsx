import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { metaDescription, profile } from "@/content/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAFAF8",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mid9t.github.io"),
  title: {
    default: "Ryu Kakuta — AI Safety Research",
    template: "%s — Ryu Kakuta",
  },
  description: metaDescription,
  openGraph: {
    title: "Ryu Kakuta — AI Safety Research",
    description: metaDescription,
    type: "website",
    images: [{ url: profile.ogImage, alt: "Ryu Kakuta" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">{children}</body>
    </html>
  );
}
