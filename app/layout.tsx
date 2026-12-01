import type { Metadata, Viewport } from "next";
import { Source_Serif_4, DM_Sans, Cormorant_Garamond, Poppins } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Titre du site « HAUTEFEUILLE » (en-têtes et pied de page).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-brand",
  display: "swap",
});

// Titres de parties de l'accueil.
const poppins = Poppins({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-poppins",
  display: "swap",
});

const description = "Le parcours de votre enfant commence ici.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Collège Lycée Hautefeuille",
  description,
  openGraph: {
    title: "Collège Lycée Hautefeuille",
    description,
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/images/logo.png", alt: "Collège Lycée Hautefeuille" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${sourceSerif.variable} ${dmSans.variable} ${cormorant.variable} ${poppins.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
