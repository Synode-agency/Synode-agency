import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import { ICONES } from "@/lib/seo";
import { accentFont } from "@/lib/polices";
import "./carte.css";

/* La même Manrope que le reste du site (`site-shell.tsx`), servie par le
   site lui-même. Ici elle sert à tout le texte, pas seulement aux titres. */
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

/**
 * LA RACINE DES CARTES DE VISITE VIRTUELLES (12/12/2026) : `/antonino`,
 * `/killian`.
 *
 * Un troisième layout racine, à côté de `(fr)` et `(en)`, parce que ces
 * pages sont plein écran et autonomes : ni le menu ni le pied de page du
 * site, ni ses feuilles de style. Elles ne chargent que `carte.css`.
 *
 * Passer d'une carte au reste du site recharge donc la page entière, comme
 * entre le français et l'anglais. C'est sans effet ici : les liens vers le
 * site s'ouvrent d'une carte qu'on vient de scanner.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: ICONES,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0C1224",
  colorScheme: "dark",
};

export default function CarteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${manrope.variable} ${accentFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
