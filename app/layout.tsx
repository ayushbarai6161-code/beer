import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Carlsberg — Probably the Best",
  description: "Since 1847. The world's most legendary lager.",
};

export const viewport: Viewport = {
  themeColor: "#004B23",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className={`${inter.className} bg-[#004B23] text-white/90 min-h-screen antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
