import { Instrument_Serif, Inter, Plus_Jakarta_Sans } from "next/font/google";

/* LA POLICE DES MOTS EN COULEUR : INSTRUMENT SERIF ITALIQUE, sur tout le
   site (27/11/2026, demande d'Antonino : « je préfère Instrument, avec ses
   serifs » ; essayées avant : Castoro, puis Playfair Light). Elle n'existe
   qu'en une graisse, la normale (400), déjà fine et très contrastée : elle
   tranche sur Manrope (500 dans les titres). Jamais de faux gras.
   Déclarée une seule fois ici : le gabarit commun pose sa variable,
   `--font-accent`, sur `<html>`. `next/font` la sert depuis le site
   lui-même. Licence libre (OFL). */
export const accentFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-accent",
  display: "swap",
});

/* LES POLICES DES DEUX ILLUSTRATIONS ANIMÉES DES RÉALISATIONS (28/11/2026) :
   Inter pour Nexus, Plus Jakarta Sans pour Coory, celles de leurs vraies
   interfaces. Servies par le site lui-même (`next/font`), jamais depuis
   les serveurs de Google : aucune adresse de visiteur ne part chez eux.
   Posées seulement sur les illustrations (`interFont.variable`,
   `jakartaFont.variable`). */
export const interFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});
export const jakartaFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});
