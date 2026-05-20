import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "KorpaGo — Pametna kupovina bez čekanja",
  description:
    "KorpaGo pretvara obična shopping kolica u pametan sistem koji prepoznaje proizvode u realnom vremenu, automatski ažurira korpu i smanjuje čekanje na kasi.",
  keywords: [
    "KorpaGo",
    "pametna kolica",
    "smart cart",
    "retail tech",
    "Balkan",
    "AI shopping",
    "trgovine",
    "supermarket",
  ],
  authors: [{ name: "KorpaGo" }],
  openGraph: {
    title: "KorpaGo — Pametna kupovina bez čekanja",
    description:
      "AI-powered smart shopping cart system za moderno iskustvo kupovine u trgovinama širom regije.",
    type: "website",
    locale: "bs_BA",
  },
};

export const viewport: Viewport = {
  themeColor: "#050B14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bs" className={inter.variable}>
      <body className="min-h-screen bg-ink-950 font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
