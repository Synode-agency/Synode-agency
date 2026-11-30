/**
 * LA SIGNATURE E-MAIL DE SYNODE, UNE SEULE SOURCE (30/11/2026, demande
 * d'Antonino : « L'équipe Synode », en français et en anglais, la même
 * taille partout).
 *
 * Elle sert :
 * - à l'accusé de réception envoyé par Brevo au prospect (`ack-email.ts`) ;
 * - à Gmail, où elle est COPIÉE (Paramètres > Signature). Un changement ici
 *   doit donc être refait à la main dans Gmail.
 *
 * MISE EN PAGE « A » (30/11/2026, choisie sur planche par Antonino, d'après
 * un modèle « photo + infos à côté ») : à gauche, le logo carré SYNODE sur
 * fond bleu nuit, le même que LinkedIn (`public/email/synode-signature-logo.png`,
 * 96 × 96, dessiné ×3, coins arrondis DANS l'image pour Outlook) ; un filet
 * gris ; à droite, l'équipe, l'agence, puis téléphone, e-mail, site et
 * LinkedIn, un par ligne, chacun précédé d'une icône (30/11/2026, style 1
 * choisi sur planche à la place des lettres T, E, W, in) : téléphone,
 * enveloppe et globe au trait bleu (les icônes lucide du site), LinkedIn
 * dans son carré bleu. Ce sont des PNG ×3 (`public/email/icones/`, 16 × 16
 * affichés) : les messageries n'affichent ni SVG ni police d'icônes. Si les
 * images sont bloquées, les icônes disparaissent (texte de remplacement
 * vide, elles sont décoratives) et les coordonnées restent lisibles.
 * L'ancien logo en ligne (`synode-signature.png`) reste dans `public/email/` :
 * les e-mails déjà envoyés l'affichent encore.
 *
 * Le texte reste lisible quand une messagerie bloque les images : « Synode »
 * remplace le logo. Les couleurs sont celles du design system : encre
 * #0B1424, gris #5A6272, bleu des liens #3A64AE, filet #D5DBE4. Les
 * coordonnées viennent de `content/coordonnees.ts`.
 *
 * Les messageries suivent mal les navigateurs : mise en page en tableaux,
 * styles en ligne, polices système, images en adresse complète. Le filet est la bordure gauche des infos : une cellule de 1px
 * disparaissait sur un téléphone de 360px. L'ensemble tient dans 328px.
 * Les icônes et les valeurs sont deux cellules (Outlook ignore la largeur
 * d'un span).
 */

import { EMAIL, TELEPHONE, TELEPHONE_LIEN } from "../content/coordonnees";

const SITE = "https://synode-agency.com";
const LINKEDIN = "https://www.linkedin.com/company/synode-agency/";
export const LOGO_SIGNATURE = `${SITE}/email/synode-signature-logo.png`;
const TAILLE_LOGO = 96;
/** Les icônes des coordonnées (PNG 48 × 48, affichés en 16 × 16). */
export const ICONES_SIGNATURE = {
  telephone: `${SITE}/email/icones/telephone.png`,
  email: `${SITE}/email/icones/email.png`,
  site: `${SITE}/email/icones/site.png`,
  linkedin: `${SITE}/email/icones/linkedin.png`,
} as const;
const TAILLE_ICONE = 16;

const ENCRE = "#0B1424";
const GRIS = "#5A6272";
const BLEU = "#3A64AE";
const FILET = "#D5DBE4";
const POLICE = "'Helvetica Neue', Helvetica, Arial, sans-serif";

type Langue = "fr" | "en";

const TEXTE: Record<Langue, { equipe: string; agence: string; site: string }> = {
  fr: { equipe: "L’équipe Synode", agence: "Agence de développement logiciel & IA · Bruxelles", site: SITE },
  en: { equipe: "The Synode team", agence: "Software development & AI agency · Brussels", site: `${SITE}/en` },
};

/* Une ligne ne se coupe qu'entre deux éléments, jamais au milieu d'un (sur
   un téléphone, l'adresse se coupait à son tiret). */
const insecable = (s: string) => `<span style="white-space:nowrap;">${s}</span>`;
const point = `<span style="color:${GRIS};">&nbsp;·</span> `;
const lien = (href: string, libelle: string, couleur: string, graisse = 400) =>
  insecable(`<a href="${href}" style="color:${couleur};font-weight:${graisse};text-decoration:none;">${libelle}</a>`);
const TABLE = `role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"`;

/** Une ligne de texte sur les deux colonnes (l'équipe, l'agence). */
const ligne = (contenu: string, style: string, bas = 0) =>
  `<tr><td colspan="2" style="padding:0 0 ${bas}px 0;font-family:${POLICE};${style}">${contenu}</td></tr>`;
/** Une coordonnée : l'icône, puis la valeur. */
const coordonnee = (icone: keyof typeof ICONES_SIGNATURE, valeur: string) =>
  `<tr><td width="25" style="width:25px;padding:0 0 4px 0;vertical-align:middle;"><img src="${ICONES_SIGNATURE[icone]}" width="${TAILLE_ICONE}" height="${TAILLE_ICONE}" alt="" style="display:block;border:0;outline:none;width:${TAILLE_ICONE}px;height:${TAILLE_ICONE}px;"></td>` +
  `<td style="padding:0 0 4px 0;font-family:${POLICE};font-size:13px;line-height:19px;color:${ENCRE};vertical-align:middle;">${valeur}</td></tr>`;

/** La signature en HTML, à placer telle quelle sous la formule de politesse. */
export function signatureHtml(langue: Langue): string {
  const t = TEXTE[langue];
  const infos = `<table ${TABLE}>
      ${ligne(t.equipe, `font-size:16px;line-height:22px;font-weight:700;color:${ENCRE};`, 2)}
      ${ligne(t.agence.replace("&", "&amp;").split(" · ").join(point), `font-size:13px;line-height:19px;color:${GRIS};`, 10)}
      ${coordonnee("telephone", lien(`tel:${TELEPHONE_LIEN}`, TELEPHONE, ENCRE))}
      ${coordonnee("email", lien(`mailto:${EMAIL}`, EMAIL, ENCRE))}
      ${coordonnee("site", lien(t.site, "synode-agency.com", BLEU, 700))}
      ${coordonnee("linkedin", lien(LINKEDIN, "LinkedIn", BLEU, 700))}
    </table>`;
  return `<table ${TABLE}>
  <tr>
    <td style="padding:0 16px 0 0;vertical-align:middle;"><a href="${t.site}" style="text-decoration:none;"><img src="${LOGO_SIGNATURE}" width="${TAILLE_LOGO}" height="${TAILLE_LOGO}" alt="Synode" style="display:block;border:0;outline:none;width:${TAILLE_LOGO}px;height:${TAILLE_LOGO}px;font-family:${POLICE};font-size:14px;font-weight:700;color:${ENCRE};"></a></td>
    <td style="padding:0 0 0 16px;border-left:1px solid ${FILET};vertical-align:middle;">${infos}</td>
  </tr>
</table>`;
}

/** La même, en texte seul (la version texte des e-mails). */
export function signatureTexte(langue: Langue): string {
  const t = TEXTE[langue];
  return [
    t.equipe,
    t.agence,
    `T  ${TELEPHONE}`,
    `E  ${EMAIL}`,
    `W  ${t.site.replace("https://", "")}`,
    `in ${LINKEDIN.replace("https://www.", "").replace(/\/$/, "")}`,
  ].join("\n");
}
