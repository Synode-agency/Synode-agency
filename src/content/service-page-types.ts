import type { ServiceKey } from "@/lib/routes";

/**
 * LA FORME D'UNE PAGE DE SERVICE (28/11/2026, fiche d'Antonino : une page
 * par service, sous la page Services).
 *
 * Les quatre pages partagent le hero et la liste « Ce qu'on construit »,
 * puis chacune a SES sections, dans son ordre : `sections` (sur blanc),
 * puis `nuit` (le bleu nuit de fin de page, d'un seul fond), l'appel final
 * et la FAQ. Le gabarit (`service-detail-page.tsx`) affiche chaque section
 * selon son `type`.
 *
 * Un texte ENTRE ASTÉRISQUES est en couleur : « pour *ceux qui les
 * utilisent.* » (Instrument Serif italique, bleu). Dans un texte qui
 * s'éclaire au défilement, chaque passage entre astérisques est un mot clé
 * (voir `conseil`).
 *
 * Le français et l'anglais suivent tous deux ce type : une clé oubliée
 * d'un côté casse la compilation.
 */

/** Un texte, ses passages entre astérisques en couleur. */
export type Accentue = string;

/** L'en-tête animé de l'accueil (`TitreAnime`) : le début fixe, puis un mot qui change. */
export type TitreTournant = {
  prefix: string;
  rotating: readonly string[];
  /** La phrase entière, pour les lecteurs d'écran et sans mouvement. */
  full: string;
  /** Sa fin, en couleur sans mouvement. */
  fullEnd: string;
};

/** La liste de ce que le service construit (2e section, la même sur les quatre pages). */
export type SectionListe = {
  type: "liste";
  id: string;
  titre: TitreTournant;
  /** À droite du titre (« Ce qu'on construit »). */
  etiquette: string;
  lignes: readonly {
    titre: string;
    texte: string;
    /** La colonne de droite : le début en gris (« Pour », « Par exemple »), puis la suite. */
    pour: readonly [string, string];
  }[];
  /** Une ligne sous la liste (« Toujours inclus… »). */
  note?: string;
  /** LES EXEMPLES SOUS LA LISTE (04/12/2026, audit SEO, choix « A »
   *  d'Antonino) : un petit titre, le lien vers toutes les réalisations,
   *  puis une ligne par exemple, qui mène à son étude de cas (`nexus`,
   *  `coory`) ou aux sites clients de la page Réalisations (`sites`).
   *  Aucun sur la page Intégration tant qu'aucune étude de cas ne montre
   *  une intégration. */
  exemples?: {
    titre: string;
    tout: string;
    items: readonly {
      nom: string;
      categorie: string;
      texte: string;
      lien: string;
      cible: "nexus" | "coory" | "sites";
    }[];
  };
};

/** Un texte qui s'éclaire mot par mot au défilement. */
export type SectionRevele = {
  type: "revele";
  id: string;
  texte: Accentue;
  /** Centré (page Web) ou à gauche. */
  centre?: boolean;
  /** La taille du texte (40, 44 ou 48px sur 1440px). */
  taille: "m" | "l" | "xl";
};

/** Le texte qui s'éclaire, et à droite nos conseils, chacun révélé avec son mot clé (Développement). */
export type SectionConseil = {
  type: "conseil";
  id: string;
  /** Ses passages entre astérisques, dans l'ordre : les mots clés des conseils, un par conseil. */
  texte: Accentue;
  etiquette: string;
  conseils: readonly { besoin: string; reponse: string }[];
};

/** Ce qui est compris : une grille de six, puis une phrase qui s'éclaire (Développement, en bleu nuit). */
export type SectionCompris = {
  type: "compris";
  id: string;
  titre: Accentue;
  items: readonly { titre: string; texte: string }[];
  apres?: Accentue;
};

/** Les étapes d'un projet, côte à côte, reliées par une flèche. */
export type SectionEtapes = {
  type: "etapes";
  id: string;
  titre: Accentue;
  phrase: string;
  etapes: readonly { titre: string; texte: string }[];
  /** Une phrase sous les étapes. */
  note?: string;
};

/** Les cas d'usage, en onglets dans un encadré (IA). */
export type SectionOnglets = {
  type: "onglets";
  id: string;
  titre: TitreTournant;
  texte: string;
  /** Le nom de la liste des onglets, pour les lecteurs d'écran. */
  libelle: string;
  etiquettes: { savoirFaire: string; exemple: string };
  cas: readonly { onglet: string; description: string; savoirFaire: string; exemple: string }[];
};

/** Jusqu'où l'IA peut aller : un sélecteur à trois positions (IA). */
export type SectionControle = {
  type: "controle";
  id: string;
  titre: Accentue;
  phrase: string;
  libelle: string;
  options: readonly { bouton: string; texte: string }[];
  /** L'option choisie au départ (0, 1 ou 2). */
  depart: number;
};

/** Ce qu'on ne fera pas (IA, en bleu nuit). */
export type SectionRefus = {
  type: "refus";
  id: string;
  titre: Accentue;
  texte: string;
  lignes: readonly string[];
};

/** La facturation électronique Peppol, dans un encadré gris (Intégration). */
export type SectionPeppol = {
  type: "peppol";
  id: string;
  surtitre: string;
  titre: Accentue;
  texte: string;
  etiquette: string;
  lignes: readonly string[];
};

/** Des flux qui tiennent : une photo qui reste à l'écran, et trois exemples (Intégration). */
export type SectionFlux = {
  type: "flux";
  id: string;
  titre: Accentue;
  texte: string;
  blocs: readonly { titre: string; chaine: string; texte: string }[];
};

/** Les outils qu'on relie, en deux rangées qui défilent (Intégration, en bleu nuit). */
export type SectionOutils = {
  type: "outils";
  id: string;
  titre: TitreTournant;
  libelle: string;
  rangees: readonly [readonly string[], readonly string[]];
};

/** Ce que ça change, en quatre cases (Web). */
export type SectionChangement = {
  type: "changement";
  id: string;
  titre: TitreTournant;
  cases: readonly { titre: Accentue; texte: string }[];
};

/** La refonte : ce qu'on garde, ce qu'on change (Web, en bleu nuit). */
export type SectionRefonte = {
  type: "refonte";
  id: string;
  etiquette: string;
  titre: Accentue;
  texte: string;
  garde: { etiquette: string; lignes: readonly string[] };
  change: { etiquette: string; lignes: readonly string[] };
};

export type SectionService =
  | SectionListe
  | SectionRevele
  | SectionConseil
  | SectionCompris
  | SectionEtapes
  | SectionOnglets
  | SectionControle
  | SectionRefus
  | SectionPeppol
  | SectionFlux
  | SectionOutils
  | SectionChangement
  | SectionRefonte;

export type ServicePageContent = {
  key: ServiceKey;
  metaTitle: string;
  metaDescription: string;
  hero: {
    /** Le fil d'Ariane : « Services », puis le nom du service. */
    ariane: { libelle: string; services: string; nom: string };
    /** LE TITRE (05/12/2026, demande d'Antonino) : DEUX lignes sur
     *  ordinateur (les deux tableaux), aussi larges que le hero ; chacune
     *  découpée en lignes de téléphone et de tablette (leurs éléments),
     *  celles du 04/12/2026 (audit SEO : il nomme le service). */
    lignes: readonly [readonly Accentue[], readonly Accentue[]];
    texte: string;
    photo: string;
    /** Le point de la photo gardé au recadrage. */
    focus: string;
    /** L'IMAGE QUI FAIT TOUT LE FOND DU HERO (28/11/2026, faites par
     *  Antonino) : la photo du service prolongée en un grand fond, une
     *  version horizontale (ordinateur, tablette couchée), son sujet à
     *  droite, et une verticale (téléphone, tablette debout), son sujet en
     *  bas. `cadrage` : le point gardé quand l'écran rogne l'image
     *  (`object-position`), pour chacune ; sur un téléphone, seule une
     *  bande verticale de la version verticale est visible. `zoneSujet` :
     *  l'ellipse autour du sujet de la photo, en part de la taille du hero
     *  (« 26% 44% at 79% 57% » : ses deux rayons, puis son centre), où le
     *  grain s'efface pour que la photo reste nette (29/11/2026). */
    fond: {
      ordinateur: string;
      telephone: string;
      cadrage: { ordinateur: string; telephone: string };
      zoneSujet: { ordinateur: string; telephone: string };
    };
  };
  /** Les sections sur blanc, dans l'ordre. */
  sections: readonly SectionService[];
  /** Les sections du bleu nuit de fin de page, avant l'appel final. */
  nuit: readonly SectionService[];
  /** L'appel final : la question (son mot en couleur) et la phrase. */
  appel: { titreAvant: string; accent: string; titreApres: string; texte: string };
  faq: { title: string; accent: string; more: string; items: readonly { q: string; a: string }[] };
};
