/**
 * L'ACCUSÉ DE RÉCEPTION ENVOYÉ AU PROSPECT, EN TEXTE ET EN HTML.
 *
 * ⚠ RÈGLE ABSOLUE : CE FICHIER NE CONTIENT QUE DU TEXTE FIXE. Rien de ce que
 * le visiteur a tapé (nom, message, entreprise…) ne doit jamais y entrer. Le
 * formulaire est public : n'importe qui peut y saisir l'adresse d'un tiers.
 * Si l'email reprenait le nom ou le message, il deviendrait un relais pour
 * envoyer, depuis notre domaine, un texte choisi par un inconnu. Voir
 * `sendAcknowledgement` dans `contact-store.ts`.
 *
 * Le HTML suit les règles des messageries, très en retard sur les
 * navigateurs : mise en page en tableaux, styles en ligne, polices système,
 * images en adresse complète.
 *
 * LA SIGNATURE (30/11/2026) : celle de `signature-email.ts`, la même que
 * dans Gmail, sous « Cordialement, ». Elle commence par « L'équipe
 * Synode ». (Retirée du 23/11 au 30/11/2026 ; l'ancienne reste dans
 * l'historique Git : `git show df67a8c:src/lib/ack-email.ts`.)
 *
 * ⚠ Toute retouche de ce fichier coûte un déploiement, soit 15 crédits
 * Netlify.
 */

import { ctaLabel } from "@/content/cta";
import { signatureHtml, signatureTexte } from "./signature-email";

const SITE = "https://synode-agency.com";

const BLUE = "#2F69DE";
const INK = "#2E2E2E";
const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

type Copy = {
  lang: "fr" | "en";
  subject: string;
  hello: string;
  received: string;
  urgent: string;
  button: string;
  bookingUrl: string;
  reply: string;
  closing: string;
};

const COPY: Record<"fr" | "en", Copy> = {
  fr: {
    lang: "fr",
    subject: "Nous avons bien reçu votre demande",
    hello: "Bonjour,",
    received: "Merci pour votre message. Il nous est bien parvenu et nous vous recontactons dans les plus brefs délais.",
    urgent: "Si c’est urgent, écrivez-nous à contact@synode-agency.com ou réservez directement un appel de 30 minutes :",
    button: ctaLabel.fr,
    bookingUrl: `${SITE}/contact#reserver`,
    reply: "Pour compléter votre demande, répondez simplement à cet e-mail.",
    closing: "Cordialement,",
  },
  en: {
    lang: "en",
    subject: "We have received your request",
    hello: "Hello,",
    received: "Thank you for your message. It has reached us and we will get back to you as soon as possible.",
    urgent: "If it’s urgent, email us at contact@synode-agency.com or book a 30-minute call directly:",
    button: ctaLabel.en,
    bookingUrl: `${SITE}/en/contact#book`,
    reply: "To add anything to your request, simply reply to this email.",
    closing: "Kind regards,",
  },
};

function text(c: Copy): string {
  return [
    c.hello,
    "",
    c.received,
    "",
    c.urgent,
    c.bookingUrl,
    "",
    c.reply,
    "",
    c.closing,
    "",
    signatureTexte(c.lang),
  ].join("\n");
}

function paragraph(content: string, bottom = 16): string {
  return `<p style="margin:0 0 ${bottom}px 0;font-family:${FONT};font-size:15px;line-height:24px;color:${INK};">${content}</p>`;
}

function html(c: Copy): string {
  const button = `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;margin:0 0 20px 0;">
  <tr>
    <td bgcolor="${BLUE}" style="background:${BLUE};border-radius:6px;">
      <a href="${c.bookingUrl}" style="display:inline-block;padding:11px 20px;font-family:${FONT};font-size:15px;line-height:20px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:6px;">${c.button}</a>
    </td>
  </tr>
</table>`;

  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${c.subject}</title>
</head>
<body style="margin:0;padding:0;background:#FFFFFF;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background:#FFFFFF;">
  <tr>
    <td align="center" style="padding:28px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;max-width:600px;">
        <tr>
          <td style="padding:0;">
            ${paragraph(c.hello)}
            ${paragraph(c.received)}
            ${paragraph(c.urgent, 14)}
            ${button}
            ${paragraph(c.reply, 24)}
            ${paragraph(c.closing, 16)}
            ${signatureHtml(c.lang)}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

export const ACK = {
  fr: { subject: COPY.fr.subject, text: text(COPY.fr), html: html(COPY.fr) },
  en: { subject: COPY.en.subject, text: text(COPY.en), html: html(COPY.en) },
} as const;
