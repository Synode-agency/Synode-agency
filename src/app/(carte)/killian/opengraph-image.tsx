import { ogContentType, ogSize } from "@/lib/og-card";
import { ogImageFichier } from "@/lib/og-image";

/* L'aperçu du lien partagé (WhatsApp, iMessage, LinkedIn) : le recto de la
   carte incliné, le nom et la baseline, dessiné une fois par le navigateur
   (`public/og/carte-killian.jpg`, voir `@/lib/og-image`). */
export const alt = "Carte de visite de Killian Schoebben, cofondateur de Synode Agency, agence de développement logiciel et d’IA à Bruxelles";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageFichier("carte-killian.jpg");
}
