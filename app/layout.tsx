import type { Metadata } from "next";
import { Jost, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { asset } from "@/lib/asset";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "VELORA | Autumn Winter 2026",
  description: "Premium minimal fashion. Explore the Autumn Winter 2026 runway.",
  icons: {
    icon: [
      {
        url: asset("/favicon.svg"),
        type: "image/svg+xml",
      },
    ],
  },
};

// Swiss 721 Outline font (GitHub Pages subpath e URL e prefix lage)
const swissFontCss = `@font-face{font-family:"Swiss721Outline";src:url("${asset(
  "/fonts/swiss721-bold-outline.ttf"
)}");font-weight:normal;font-style:normal;font-display:swap;}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${cormorant.variable} h-full antialiased`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: swissFontCss }} />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans">
        {children}
      </body>
    </html>
  );
}