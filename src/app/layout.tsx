import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"

import {
  ClerkProvider,
} from '@clerk/nextjs'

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
  title: "Eltiparisi - Test drive",
  description: "Aplikacioni per testimin e teorise se lejes se drejtimit",
  authors: [{name: 'Aldi Poshnjari', url: ''}],
  applicationName: 'eltiparisitestdrive',
  icons: null
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <Analytics/>
      <html lang="en" className="scroll-smooth">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
    
  );
}
