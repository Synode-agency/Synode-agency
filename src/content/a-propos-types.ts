import type { ServiceKey } from "@/lib/routes";

/**
 * LA PAGE À PROPOS (29/11/2026, fiche « Page À propos de Synode »
 * d'Antonino, maquette `maquette-a-propos.dc.html`) : la forme de ses
 * textes, la même en français et en anglais
 * (`src/content/{fr,en}/a-propos.ts`).
 *
 * Convention : un passage entre astérisques est en Instrument Serif
 * italique, en bleu (`accentue`).
 */
export type Fondateur = {
  prenom: string;
  nom: string;
  photo: { src: string; largeur: number; hauteur: number; position: string };
  alt: string;
  role: string;
  texte: string;
};

export type PageAPropos = {
  meta: { title: string; description: string };
  hero: {
    /** Les deux lignes du titre ; la seconde, tout en couleur. */
    lignes: readonly [string, string];
    texte: string;
  };
  histoire: {
    etiquette: string;
    /** « Fondée en 2026 » / « à Bruxelles », sur deux lignes. */
    date: readonly [string, string];
    texte: string;
  };
  fondateurs: { titre: string; phrase: string; personnes: readonly [Fondateur, Fondateur] };
  principes: {
    /** Le titre sur deux lignes ; la seconde, tout en couleur. */
    titre: readonly [string, string];
    texte: string;
    items: readonly { titre: string; sousTitre: string; texte: string }[];
  };
  metiers: {
    titre: { prefix: string; rotating: readonly string[]; full: string; fullEnd: string };
    etiquette: string;
    lien: string;
    items: readonly { service: ServiceKey; titre: string; texte: string }[];
  };
  engagement: string;
  confiance: string;
  appel: { titreAvant: string; accent: string; titreApres: string; texte: string };
};
