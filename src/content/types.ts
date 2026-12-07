import type { Locale } from "@/lib/routes";
import type { fr } from "./fr";

/**
 * LA FORME COMMUNE DES DEUX LANGUES.
 *
 * Le français fait foi : `SiteContent` est la forme du contenu français, sans
 * ses valeurs. Chaque fichier anglais la respecte (`satisfies`), donc une clé
 * oubliée, ajoutée ou mal nommée d'un côté casse la compilation au lieu de
 * laisser une page anglaise vide ou incomplète.
 */

/**
 * Retire les valeurs littérales de `as const` pour ne garder que la forme.
 *
 * Sauf pour les champs nommés `key` : ce sont des identifiants que le code
 * lit (`"connect"`, `"ai"`, `"software"` pour les trois services), pas du
 * texte. Ils gardent leur valeur exacte, et l'anglais doit reprendre les
 * mêmes.
 */
export type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? readonly Widen<U>[]
        : T extends object
          ? { [K in keyof T]: K extends "key" ? T[K] : Widen<T[K]> }
          : T;

export type SiteContent = Omit<Widen<typeof fr>, "locale"> & { locale: Locale };

/** Une réalisation, telle que l'accueil la montre (nom, phrase, lien vers
 *  sa fiche) et le plan du site la liste. Les fiches détaillées vivent dans
 *  `realisations.ts`. */
export type CaseCard = {
  slug: string;
  name: string;
  /** Une phrase. */
  summary: string;
};
