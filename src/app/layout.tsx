import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cameron Johnson | Filmmaker & Cinematographer | Solo Films",
  description:
    "15+ years of cinematic storytelling with intention. Commercial production, short films, music videos, weddings, and more. Cincinnati-based filmmaker.",
  keywords: [
    "filmmaker",
    "cinematographer",
    "Cincinnati",
    "Solo Films",
    "Cameron Johnson",
    "commercial production",
    "music videos",
    "wedding videography",
  ],
  openGraph: {
    title: "Cameron Johnson | Filmmaker & Cinematographer",
    description: "Cinematic storytelling with intention. 15+ years of experience.",
    type: "website",
    url: "https://cameron-johnson-portfolio.vercel.app",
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
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#ededed]">
        {children}
      </body>
    </html>
  );
}
