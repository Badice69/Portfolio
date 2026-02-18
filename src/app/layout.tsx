import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Badice Chaalane | Portfolio",
    template: "%s | Badice Chaalane",
  },
  description:
    "Étudiant BUT GEII en alternance chez ABC Automation. Spécialisé en automatisme, GTB, supervision et informatique industrielle. À la recherche d'une école d'ingénieur en apprentissage.",
  keywords: [
    "Badice Chaalane",
    "Portfolio",
    "BUT GEII",
    "Automatisme",
    "GTB",
    "Supervision",
    "Informatique industrielle",
    "IUT Lyon 1",
    "Alternance",
    "TIA Portal",
    "Unity Pro",
    "Modbus",
    "Python",
  ],
  authors: [{ name: "Badice Chaalane" }],
  creator: "Badice Chaalane",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://portfolio-delta-three-80.vercel.app/",
    siteName: "Portfolio Badice Chaalane",
    title: "Badice Chaalane | Portfolio",
    description:
      "Étudiant BUT GEII en alternance. Automatisme, GTB, supervision et informatique industrielle.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Badice Chaalane | Portfolio",
    description:
      "Étudiant BUT GEII en alternance. Automatisme, GTB, supervision et informatique industrielle.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
