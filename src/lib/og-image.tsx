import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * L'image de partage d'une langue, prête à servir.
 *
 * Partagée par TOUS les fichiers `opengraph-image.tsx` du site. Il y en a un
 * à la racine de chaque langue, et un dans chaque dossier dont la page
 * déclare ses propres métadonnées `openGraph` : Solutions, Cas d'usage,
 * Réalisations, Équipe, Contact, les fiches solution et les fiches
 * réalisation.
 *
 * ⚠ POURQUOI AUTANT DE FICHIERS. Une page qui déclare `openGraph` REMPLACE
 * celui de son parent au lieu de le compléter, image comprise : c'est la
 * règle de fusion des métadonnées de Next. L'image posée à la racine de la
 * langue ne servait donc qu'aux pages sans `openGraph` propre (l'accueil,
 * les pages légales). Partagées sur LinkedIn ou WhatsApp, Solutions, Équipe
 * ou Contact sortaient sans aperçu. Un fichier image dans le dossier de la
 * page passe, lui, AVANT ses métadonnées : il rétablit l'image.
 *
 * L'IMAGE ELLE-MÊME (30/11/2026, proposition « B » choisie par Antonino) :
 * le logo recomposé, le surtitre et le titre du hero sur deux lignes à
 * gauche, en Manrope et Instrument Serif ; à droite, la photo de l'IA
 * fondue dans le bleu nuit, avec les lueurs et le grain du hero de
 * l'accueil (`public/og/synode-fr.jpg`, `synode-en.jpg`). Le moteur de
 * dessin de Next (`next/og`) ne sait ni lire ces polices ni faire le
 * grain : elle est dessinée par le navigateur
 * (`docs/design-system/generer-carte-partage.mjs`, local, à relancer quand
 * le titre change) et servie telle quelle.
 */

const images: Record<string, Buffer> = {};

/** Une image JPEG de `public/og/`, servie telle quelle. */
export function ogImageFichier(fichier: string) {
  /* Lue une seule fois par processus, au premier rendu. */
  const image = (images[fichier] ??= readFileSync(join(process.cwd(), "public/og", fichier)));
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/jpeg" } });
}

export function ogImage(locale: "fr" | "en") {
  return ogImageFichier(`synode-${locale}.jpg`);
}
