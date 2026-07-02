import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MediMateProvider } from "@/context/MediMateContext";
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
  title: "MediMate - Personal & Family Healthcare Assistant",
  description: "Track medications, understand reports, check symptoms, and coordinate family healthcare in one secure, professional portal.",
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
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white">
        <MediMateProvider>
          {children}
        </MediMateProvider>
      </body>
    </html>
  );
}
