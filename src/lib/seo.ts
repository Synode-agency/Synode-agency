import type { Metadata } from "next";
import { path, type Locale } from "@/lib/routes";

/**
 * Le nom du site et le socle commun des métadonnées : titres des pages,
 * liens entre langues et cartes de partage (l'aperçu qui s'affiche quand on
 * envoie un lien par WhatsApp, par message, sur LinkedIn…).
 *
 * « SYNODE AGENCY » PARTOUT (05/12/2026, décision d'Antonino) : c'est ce
 * que les gens tapent, le nom de la fiche Google et de la page LinkedIn.
 * Avec « Synode » seul, Google ne trouvait pas le site pour « Synode Agency »
 * (Synode.AI, au Canada, prend la place) et affichait « synode-agency.com »
 * comme nom de site. Les titres deviennent « Sujet · Synode Agency »,
 * l'accueil commence par le nom. Le logo reste « Synode » ; « Synode » seul
 * devient l'autre nom (`organization.ts`). Remplace la décision du
 * 24/11/2026 (« Synode » seul).
 */
export const SITE_NAME = "Synode Agency";

/** Le titre d'une page : son sujet, puis le nom (« Contact · Synode Agency »). */
export const withBrand = (title: string) => `${title} · ${SITE_NAME}`;

/**
 * Ce que chaque carte de partage doit porter.
 *
 * ⚠ Une page qui déclare son propre `openGraph` REMPLACE celui du layout,
 * sans fusion : sans ce socle, le nom du site et la langue disparaissaient
 * de la carte de toutes ces pages.
 */
export const ogBase = (locale: Locale) => ({
  siteName: SITE_NAME,
  locale: locale === "fr" ? "fr_BE" : "en_BE",
  type: "website" as const,
});

/**
 * LES MÉTADONNÉES D'UNE PAGE (brief, section 10) : le titre exact, la
 * description, l'adresse canonique, la même page dans l'autre langue
 * (`hreflang` fr-BE, en, et x-default vers le français) et la carte de
 * partage. `route` est l'adresse française de la page (`ROUTES`).
 */
/**
 * LE FAVICON (27/11/2026, demande d'Antonino) : le N du logo, BLEU NUIT
 * #090F1F quand le navigateur est en thème clair (30/11/2026, comme le
 * logo ; noir avant), BLANC en thème sombre (`public/icon.svg`, qui suit
 * `prefers-color-scheme`). Le PNG (le N bleu nuit) sert aux navigateurs
 * sans favicon SVG ; déclaré avant le SVG, avec sa taille, pour que Chrome
 * prenne le SVG. Remplace l'ancien « S » bleu (`app/favicon.ico`,
 * `app/icon.png`).
 *
 * 01/12/2026 : Google montrait encore l'ancien « S » dans ses résultats.
 * Il recommande un favicon d'au moins 48 px : `favicon-192.png` (même
 * dessin, tiré du masque de `icon.svg`). Et `public/favicon.ico` (16, 32,
 * 48 px), non déclaré, remplace la page 404 à l'adresse que les robots
 * essaient d'office.
 */
export const ICONES: Metadata["icons"] = {
  icon: [
    { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    { url: "/icon.svg", type: "image/svg+xml" },
  ],
  /* Déclarer `icons` ici masque l'icône d'écran d'accueil du fichier
     `app/apple-icon.png` : on la redonne. */
  apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
};

export function pageMetadata({
  locale,
  route,
  title,
  description,
  noindex = false,
}: {
  locale: Locale;
  route: string;
  title: string;
  description: string;
  noindex?: boolean;
}): Metadata {
  const url = path(locale, route);
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { "fr-BE": path("fr", route), en: path("en", route), "x-default": path("fr", route) },
    },
    openGraph: { ...ogBase(locale), title, description, url },
    twitter: { card: "summary_large_image", title, description },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
