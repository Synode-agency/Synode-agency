/**
 * LES CARTES DE VISITE VIRTUELLES (12/12/2026) : la seule source de vérité.
 *
 * Deux pages plein écran, `/antonino` et `/killian`, ouvertes par le QR code
 * de la carte imprimée ou par un lien reçu. Tout ce qu'elles affichent, la
 * fiche contact (`.vcf`), l'image de partage et les QR codes viennent d'ici.
 *
 * ⚠ Ajouter une carte, c'est aussi : ses deux routes dans `app/(carte)/`,
 * sa redirection des majuscules (`next.config.ts`), son image de partage
 * (`public/og/carte-<slug>.jpg`) et son QR code (`scripts/generate-qr.mjs`).
 */

export type Carte = {
  slug: string;
  prenom: string;
  nom: string;
  fonction: string;
  /** Le numéro tel qu'il s'affiche. */
  telephone: string;
  /** Le même pour les liens `tel:`. */
  telephoneE164: string;
  /** Le même pour `wa.me`, sans le « + ». */
  whatsapp: string;
  email: string;
  linkedin: string;
};

export const cartes = {
  antonino: {
    slug: "antonino",
    prenom: "Antonino",
    nom: "Lo Bianco",
    fonction: "Cofondateur · Développeur",
    telephone: "+32 487 30 18 90",
    telephoneE164: "+32487301890",
    whatsapp: "32487301890",
    email: "antonino@synode-agency.com",
    linkedin: "https://www.linkedin.com/in/antoninolobianco/",
  },
  killian: {
    slug: "killian",
    prenom: "Killian",
    nom: "Schoebben",
    fonction: "Cofondateur · Développeur",
    telephone: "+32 465 46 22 54",
    telephoneE164: "+32465462254",
    whatsapp: "32465462254",
    email: "killian@synode-agency.com",
    linkedin: "https://www.linkedin.com/in/killian-schoebben-515bb1404/",
  },
} as const satisfies Record<string, Carte>;

export type SlugCarte = keyof typeof cartes;

export const agence = {
  nom: "Synode Agency",
  emailContact: "contact@synode-agency.com",
  /* Toujours l'adresse de production, jamais `siteUrl` : ces adresses
     partent dans les QR codes, les fiches contact et les partages. */
  site: "https://synode-agency.com",
  siteAffiche: "synode-agency.com",
  /* La page Contact, qui porte le calendrier Cal.com. */
  rendezVous: "https://synode-agency.com/contact",
  baseline: "Agence de développement logiciel & IA · Bruxelles",
  ville: "Bruxelles",
} as const;

/** L'adresse complète d'une carte (QR code, vCard, partage). */
export const urlCarte = (slug: SlugCarte) => `${agence.site}/${slug}`;

/** La même, sans « https:// », pour l'afficher. */
export const urlCarteAffichee = (slug: SlugCarte) => `${agence.siteAffiche}/${slug}`;

/** « d’Antonino », « de Killian » : l'élision devant une voyelle ou un h. */
export const dePrenom = (prenom: string) => (/^[aeiouyhâàéèêëîïôöûüAEIOUYHÂÀÉÈÊÎÏÔÛ]/.test(prenom) ? `d’${prenom}` : `de ${prenom}`);

/** Le nom du fichier de la fiche contact : « Antonino-Lo-Bianco.vcf ». */
export const fichierVCard = (carte: Carte) => `${carte.prenom}-${carte.nom}`.replace(/\s+/g, "-") + ".vcf";
