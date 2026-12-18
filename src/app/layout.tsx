
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PageShell from "@/components/layout/PageShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Happy Electrical Corporation | Electrical Products & Supply",
    template: "%s | Happy Electrical Corporation",
  },
  description:
    "Electrical products and equipment supply for commercial, industrial and transformer-related requirements in Guntur, Andhra Pradesh.",
  keywords: [
    "Happy Electrical Corporation",
    "Electrical Products Supplier",
    "Electrical Equipment",
    "Transformer Supply",
    "Guntur Electrical Supplier",
  ],
  authors: [{ name: "Happy Electrical Corporation" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
