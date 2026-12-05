/**
 * LES PAGES RÉALISATIONS (28/11/2026, fiche « Pages Réalisations, Coory et
 * Nexus » d'Antonino) : la forme de leurs textes, la même en français et
 * en anglais (`src/content/{fr,en}/realisations.ts`).
 *
 * Convention des textes : un passage entre astérisques est en Instrument
 * Serif italique, en bleu (`accentue`).
 */

/** Le titre et la phrase de l'appel final (le champ et ses exemples sont ceux de l'accueil). */
export type AppelRealisation = {
  titreAvant: string;
  accent: string;
  titreApres: string;
  texte: string;
};

/** Une image : son fichier, sa taille réelle (sans recadrage) et son texte de remplacement. */
export type ImageRealisation = {
  src: string;
  largeur: number;
  hauteur: number;
  alt: string;
};

/** Un des deux projets phares de la page Réalisations (Nexus, puis Coory). */
export type ProjetPhare = {
  slug: "nexus" | "coory";
  categorie: string;
  nom: string;
  accroche: string;
  description: string;
  fait: string;
  statut: string;
  /** L'encadré sous le statut (Nexus seulement). */
  note?: string;
  /** Le nom lu par les lecteurs d'écran sur la carte animée (« Voir l'étude de cas Nexus »). */
  lienCarte: string;
};

/** Un site client, sous sa capture. */
export type SiteClient = {
  nom: string;
  image: ImageRealisation;
  categorie: string;
  domaine: string;
  url: string;
  description: string;
  fait: string;
};

export type PageRealisations = {
  meta: { title: string; description: string };
  hero: {
    /** Les deux lignes du titre. */
    lignes: readonly [string, string];
    texte: string;
  };
  libelles: {
    fait: string;
    statut: string;
    voir: string;
    /** « Ouvrir le site {nom} » : le nom suit. */
    ouvrirSite: string;
    nouvelOnglet: string;
  };
  projets: readonly ProjetPhare[];
  sites: {
    titre: { prefix: string; rotating: readonly string[]; full: string; fullEnd: string };
    items: readonly SiteClient[];
  };
  declaration: string;
  appel: AppelRealisation;
};

/** Une étude de cas (Nexus ou Coory) : un seul gabarit, deux contenus. */
export type EtudeDeCas = {
  slug: "nexus" | "coory";
  nom: string;
  meta: { title: string; description: string };
  hero: {
    ariane: { libelle: string; realisations: string };
    /** Les deux lignes du titre ; la seconde, tout en couleur. */
    lignes: readonly [string, string];
    texte: string;
    /** Le nom de l'illustration animée pour les lecteurs d'écran. */
    illustration: string;
    /** La description de son image fixe, montrée avant l'animation sur
     *  l'accueil et `/realisations` (la façade, 05/12/2026) : le texte
     *  alternatif que lit Google. */
    apercu: string;
  };
  contexte: { etiquette: string; texte: string };
  enBref: { etiquette: string; lignes: readonly { libelle: string; valeur: string }[] };
  construit: { titre: string; lignes: readonly { titre: string; texte: string }[] };
  ecrans: {
    principale: { image: ImageRealisation; titre: string; texte: string };
    telephone: {
      etiquette: string;
      titre: string;
      texte: string;
      legendes: readonly { titre: string; texte: string }[];
      images: readonly [ImageRealisation, ImageRealisation];
    };
    escalier: readonly [
      { image: ImageRealisation; titre: string; texte: string },
      { image: ImageRealisation; titre: string; texte: string },
    ];
  };
  demo: {
    etiquette: string;
    titre: string;
    texte: string;
    bouton: string;
    nouvelOnglet: string;
    /** L'adresse de la démo, ou `coory` : celle des variables Netlify (`COORY_DEMO`), avec ses identifiants. */
    lien: string | "coory";
    identifiants?: { adresse: string; motDePasse: string };
  };
  ia: { lignes: readonly [string, string]; texte: string; citation: string };
  objectifs: { titre: string; note: string; items: readonly string[] };
  appel: AppelRealisation;
  suivant: { libelle: string; slug: "nexus" | "coory"; nom: string };
};
