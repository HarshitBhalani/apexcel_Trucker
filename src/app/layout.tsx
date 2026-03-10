import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import TopLoader from "@/components/TopLoader";
import GoToTopButton from "@/components/layout/GoToTopButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apexcel Move — Book Trucks Online. Move Freight Faster.",
  description:
    "Apexcel Move is an online truck booking and freight platform connecting truckers, shippers, and businesses across India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GoogleAnalytics />
        <TopLoader />

        {/* MAIN APP */}
        <div className="min-h-screen w-full">
          {children}
        </div>

        <GoToTopButton />
      </body>
    </html>
  );
}