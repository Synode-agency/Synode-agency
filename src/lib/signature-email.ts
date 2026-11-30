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
 * Le texte reste lisible quand une messagerie bloque les images : le logo
 * est la seule image, avec « Synode » pour texte de remplacement : SYNODE
 * en bleu nuit #090F1F, sans fond (`public/email/synode-signature.png`,
 * 102 × 22, dessiné ×3 ; choix d'Antonino, le cartouche noir essayé avant
 * est refusé). En mode sombre, il ressort peu : c'est accepté. Les couleurs
 * sont celles du design system : encre
 * #0B1424, gris #5A6272, bleu des petits liens #3A64AE. Les coordonnées
 * viennent de `content/coordonnees.ts`.
 *
 * Les messageries suivent mal les navigateurs : mise en page en tableau,
 * styles en ligne, polices système, image en adresse complète.
 */

import { EMAIL, TELEPHONE, TELEPHONE_LIEN } from "../content/coordonnees";

const SITE = "https://synode-agency.com";
const LINKEDIN = "https://www.linkedin.com/company/synode-agency/";
export const LOGO_SIGNATURE = `${SITE}/email/synode-signature.png`;

const ENCRE = "#0B1424";
const GRIS = "#5A6272";
const BLEU = "#3A64AE";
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
const ligne = (contenu: string, style: string, bas = 0) =>
  `<tr><td style="padding:0 0 ${bas}px 0;font-family:${POLICE};${style}">${contenu}</td></tr>`;

/** La signature en HTML, à placer telle quelle sous la formule de politesse. */
export function signatureHtml(langue: Langue): string {
  const t = TEXTE[langue];
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
  <tr><td style="padding:0 0 14px 0;"><a href="${t.site}" style="text-decoration:none;"><img src="${LOGO_SIGNATURE}" width="102" height="22" alt="Synode" style="display:block;border:0;outline:none;width:102px;height:22px;font-family:${POLICE};font-size:14px;font-weight:700;color:${ENCRE};"></a></td></tr>
  ${ligne(t.equipe, `font-size:14px;line-height:20px;font-weight:700;color:${ENCRE};`)}
  ${ligne(t.agence.replace("&", "&amp;").split(" · ").map(insecable).join(point), `font-size:13px;line-height:20px;color:${GRIS};`, 6)}
  ${ligne(`${lien(`tel:${TELEPHONE_LIEN}`, TELEPHONE, ENCRE)}${point}${lien(`mailto:${EMAIL}`, EMAIL, ENCRE)}`, `font-size:13px;line-height:20px;color:${ENCRE};`)}
  ${ligne(`${lien(t.site, "synode-agency.com", BLEU, 700)}${point}${lien(LINKEDIN, "LinkedIn", BLEU, 700)}`, `font-size:13px;line-height:20px;`)}
</table>`;
}

/** La même, en texte seul (la version texte des e-mails). */
export function signatureTexte(langue: Langue): string {
  const t = TEXTE[langue];
  return [t.equipe, t.agence, `${TELEPHONE} · ${EMAIL}`, `${t.site.replace("https://", "")} · ${LINKEDIN.replace("https://www.", "").replace(/\/$/, "")}`].join("\n");
}
