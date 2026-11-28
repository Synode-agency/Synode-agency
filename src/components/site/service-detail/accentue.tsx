import { Fragment, type ReactNode } from "react";

/**
 * LES MOTS EN COULEUR DES PAGES DE SERVICE (28/11/2026) : dans les textes
 * de `src/content/*\/service-pages/`, un passage entre astérisques est en
 * Instrument Serif italique, en bleu (« pour *ceux qui les utilisent.* »).
 * Sans composant client : servi tel quel, utilisable partout.
 */
export function accentue(texte: string, classe: string): ReactNode {
  return texte.split("*").map((morceau, i) =>
    i % 2 === 1 ? (
      <em key={i} className={classe}>
        {morceau}
      </em>
    ) : (
      <Fragment key={i}>{morceau}</Fragment>
    ),
  );
}

/** Un mot d'un texte qui s'éclaire au défilement. */
export type Mot = {
  texte: string;
  /** Dans un passage entre astérisques. */
  accent: boolean;
  /** Le rang de ce passage dans le texte (0, 1, 2…), ou -1. */
  groupe: number;
};

/** Coupe un texte en mots, en gardant la trace des passages entre astérisques. */
export function decouper(texte: string): Mot[] {
  const mots: Mot[] = [];
  let groupe = -1;
  texte.split("*").forEach((morceau, i) => {
    const accent = i % 2 === 1;
    if (accent) groupe += 1;
    for (const mot of morceau.split(/\s+/)) {
      if (mot) mots.push({ texte: mot, accent, groupe: accent ? groupe : -1 });
    }
  });
  return mots;
}
