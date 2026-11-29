import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/eb-garamond";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Replace with the real domain (or set NEXT_PUBLIC_SITE_URL in your hosting settings)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.shapers.it";

const title = "Shapers — Laboratori e corsi d’inglese a Firenze";
const description =
  "Laboratori di inglese e ricerca didattica, corsi d’inglese privati e di gruppo a Firenze. Iscrizioni aperte per settembre 2027: compila il modulo per essere inserito nella lista d’attesa.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Shapers",
  keywords: [
    "Shapers",
    "Firenze",
    "laboratori d’inglese",
    "corsi d’inglese",
    "inglese per bambini",
    "inglese per ragazzi",
    "certificazioni Cambridge",
    "insegnanti madrelingua",
    "Become a shaper",
  ],
  authors: [{ name: "Shapers di Thaleia Arzoglou e Grace Govan S.N.C." }],
  creator: "Shapers",
  publisher: "Shapers",
  icons: { apple: "/apple-icon.png" },
  openGraph: {
    type: "website",
    siteName: "Shapers",
    title,
    description:
      "Iscrizioni aperte per settembre 2027. Laboratori, corsi d’inglese e opportunità per insegnanti a Firenze.",
    url: "/",
    locale: "it_IT",
    alternateLocale: ["en_GB"],
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shapers — Firenze",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Iscrizioni aperte per settembre 2027. Laboratori, corsi d’inglese e opportunità per insegnanti a Firenze.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="flex min-h-dvh flex-col">
          <Header />
          <div id="content" className="flex flex-1 flex-col">
            {children}
          </div>
          <Footer />
      </body>
    </html>
  );
}