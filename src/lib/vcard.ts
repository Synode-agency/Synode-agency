import { readFileSync } from "node:fs";
import { join } from "node:path";
import { agence, cartes, fichierVCard, urlCarte, type SlugCarte } from "@/lib/cartes";

/**
 * LA FICHE CONTACT D'UNE CARTE DE VISITE (vCard 3.0, 12/12/2026).
 *
 * Servie par `/<slug>/contact.vcf`, ouverte par « Enregistrer le contact ».
 * La 3.0 est la version que l'iPhone et Android lisent tous les deux sans
 * surprise. Sur iPhone, Safari ouvre la fiche « Nouveau contact » ; sur
 * Android, Chrome télécharge le fichier, que Contacts ouvre.
 *
 * Le lien « Carte de visite » (item1) compte le plus : quelqu'un qui a gardé
 * le contact peut rouvrir la carte depuis son carnet et la transmettre.
 *
 * La photo (`public/cartes/photo-contact.png`, 256 × 256, le N blanc sur le
 * bleu nuit) a été tirée une fois de `n-synode-blanc.png`, à la moitié de
 * la largeur. Le fichier complet pèse moins de 5 Ko.
 */

/** Les caractères réservés d'une valeur texte : `\`, `,`, `;` et le retour à la ligne. */
const echapper = (valeur: string) =>
  valeur.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\r?\n/g, "\\n");

/**
 * Les lignes de plus de 75 octets sont repliées (RFC 2425) : un retour à la
 * ligne suivi d'une espace, sans jamais couper un caractère accentué.
 */
function replier(ligne: string) {
  const morceaux: string[] = [];
  let courant = "";
  let octets = 0;
  for (const caractere of ligne) {
    const taille = Buffer.byteLength(caractere);
    /* La première ligne a droit à 75 octets, les suivantes à 74 (l'espace). */
    if (octets + taille > (morceaux.length === 0 ? 75 : 74)) {
      morceaux.push(courant);
      courant = "";
      octets = 0;
    }
    courant += caractere;
    octets += taille;
  }
  morceaux.push(courant);
  return morceaux.join("\r\n ");
}

let photo: string | undefined;

export function vCard(slug: SlugCarte) {
  const carte = cartes[slug];
  const url = urlCarte(slug);
  /* Lue une seule fois : la route est construite au build. */
  photo ??= readFileSync(join(process.cwd(), "public/cartes/photo-contact.png")).toString("base64");

  const lignes = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${echapper(carte.nom)};${echapper(carte.prenom)};;;`,
    `FN:${echapper(`${carte.prenom} ${carte.nom}`)}`,
    `ORG:${echapper(agence.nom)}`,
    `TITLE:${echapper(carte.fonction)}`,
    `TEL;TYPE=CELL,VOICE:${carte.telephoneE164}`,
    `EMAIL;TYPE=INTERNET,WORK:${carte.email}`,
    `EMAIL;TYPE=INTERNET,WORK:${agence.emailContact}`,
    `item1.URL:${url}`,
    "item1.X-ABLabel:Carte de visite",
    `item2.URL:${agence.site}`,
    "item2.X-ABLabel:Site",
    `item3.URL:${carte.linkedin}`,
    "item3.X-ABLabel:LinkedIn",
    `ADR;TYPE=WORK:;;;${echapper(agence.ville)};;;Belgique`,
    `NOTE:${echapper(`${agence.baseline}\nMa carte de visite : ${url}`)}`,
    `PHOTO;ENCODING=b;TYPE=PNG:${photo}`,
    "END:VCARD",
  ];
  return lignes.map(replier).join("\r\n") + "\r\n";
}

/** La réponse de la route `/<slug>/contact.vcf`. */
export function reponseVCard(slug: SlugCarte) {
  return new Response(vCard(slug), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${fichierVCard(cartes[slug])}"`,
    },
  });
}
