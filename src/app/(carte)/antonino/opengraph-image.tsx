import { ogContentType, ogSize } from "@/lib/og-card";
import { ogImageFichier } from "@/lib/og-image";

/* L'aperçu du lien partagé (WhatsApp, iMessage, LinkedIn) : le recto de la
   carte incliné, le nom et la baseline, dessiné une fois par le navigateur
   (`public/og/carte-antonino.jpg`, voir `@/lib/og-image`). */
export const alt = "Carte de visite d’Antonino Lo Bianco, cofondateur de Synode Agency, agence de développement logiciel et d’IA à Bruxelles";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageFichier("carte-antonino.jpg");
}
