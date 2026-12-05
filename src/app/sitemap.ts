import type { MetadataRoute } from "next";
import { CASES, ROUTES, SERVICE_KEYS, path, servicePageRoute } from "@/content";
import { siteUrl } from "@/lib/site-url";

/* ---- LA DATE DE DERNIÈRE MODIFICATION, PAGE PAR PAGE (04/12/2026, audit
   SEO ; avant, une seule date pour tout le site).

   La DATE DU CONTENU, écrite à la main, et non celle du build : sinon
   chaque déploiement annoncerait que toutes les pages ont changé, et un
   moteur de recherche cesserait de croire ce champ. Changer le texte, le
   titre ou la description d'une page, c'est aussi changer sa date ici
   (la même pour ses deux langues). Une page absente prend `PAR_DEFAUT`.
   Relevé du 04/12/2026 dans l'historique Git (le dernier changement de
   ses textes), plus les pages changées le jour même.
   LE 05/12/2026, TOUTES LES PAGES ONT CHANGÉ : « Synode Agency » dans
   chaque titre, la mention « Sur rendez-vous » et l'entité Smart dans le
   pied de page (et, selon la page : le vocabulaire du rendez-vous, les
   titres des services, l'image fixe des réalisations, les mentions). ---- */
const PAR_DEFAUT = "2026-12-05";
const DERNIERE_MODIFICATION: Record<string, string> = {
  [ROUTES.home]: "2026-12-05",
  [ROUTES.services]: "2026-12-05",
  ...Object.fromEntries(SERVICE_KEYS.map((key) => [servicePageRoute(key), "2026-12-05"])),
  [ROUTES.work]: "2026-12-05",
  [`${ROUTES.work}/nexus`]: "2026-12-05",
  [`${ROUTES.work}/coory`]: "2026-12-05",
  [ROUTES.about]: "2026-12-05",
  [ROUTES.contact]: "2026-12-05",
  [ROUTES.legalNotice]: "2026-12-05",
  [ROUTES.privacy]: "2026-12-05",
};

/**
 * Le plan du site, chaque page appariée à sa traduction.
 *
 * Depuis la refonte du 24/11/2026 : cinq pages, les fiches des réalisations
 * et les deux pages légales, en français et en anglais. Les adresses
 * anglaises viennent de `path()`, qui connaît leurs traductions
 * (`/en/work`, `/en/about`…).
 *
 * Deux pages n'y figurent pas, et c'est délibéré : `/merci` (`/en/thanks`),
 * qui n'a de sens qu'après un envoi, et `/design-system`, qui n'existe
 * qu'en développement. La première porte en plus un `robots: noindex`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { route: string; priority: number }[] = [
    { route: ROUTES.home, priority: 1 },
    { route: ROUTES.services, priority: 0.9 },
    /* Les pages des quatre services (28/11/2026). */
    ...SERVICE_KEYS.map((key) => ({ route: servicePageRoute(key), priority: 0.8 })),
    { route: ROUTES.work, priority: 0.8 },
    ...CASES.fr.map((c) => ({ route: `${ROUTES.work}/${c.slug}`, priority: 0.6 })),
    { route: ROUTES.about, priority: 0.7 },
    { route: ROUTES.contact, priority: 0.8 },
    { route: ROUTES.legalNotice, priority: 0.2 },
    { route: ROUTES.privacy, priority: 0.2 },
  ];

  return pages.flatMap(({ route, priority }) => {
    const lastModified = new Date(DERNIERE_MODIFICATION[route] ?? PAR_DEFAUT);
    const fr = `${siteUrl}${path("fr", route) === "/" ? "" : path("fr", route)}`;
    const en = `${siteUrl}${path("en", route)}`;
    /* `x-default` comme sur les pages : le français est la version par défaut. */
    const alternates = { languages: { "fr-BE": fr || siteUrl, en, "x-default": fr || siteUrl } };
    return [
      { url: fr || siteUrl, lastModified, priority, alternates },
      /* La version anglaise est servie, mais le français est la langue
         d'origine du site : elle passe légèrement derrière. */
      { url: en, lastModified, priority: Math.round(priority * 90) / 100, alternates },
    ];
  });
}
