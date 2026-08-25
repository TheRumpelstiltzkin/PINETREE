import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  style: ["normal", "italic"],
  weight: "400",
});

const jbm = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbm",
});

export const metadata: Metadata = {
  title: "EVERGREEN OS — AI Workflow for Digital Products",
  description:
    "A six-stage AI workflow for building digital & info products — ebooks, planners, Notion dashboards, templates, stock media, music loops, mini courses — that you create once and sell forever.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${instrument.variable} ${jbm.variable}`}>
      <body className="noise bg-ink font-sans text-bone antialiased">
        {children}
      </body>
    </html>
  );
}
