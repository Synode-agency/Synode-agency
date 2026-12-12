import { cartes } from "@/lib/cartes";

/**
 * `/Antonino`, `/KILLIAN`… → `/antonino`, `/killian` (308, 12/12/2026).
 *
 * Atteinte par la réécriture de repli de `next.config.ts` (voir le
 * commentaire là-bas), seulement quand l'adresse tapée n'existe pas telle
 * quelle : jamais pour la bonne adresse, en minuscules.
 */
export async function GET(_requete: Request, contexte: { params: Promise<{ slug: string }> }) {
  const { slug } = await contexte.params;
  const cible = slug.toLowerCase();
  if (!Object.hasOwn(cartes, cible)) return new Response("Page introuvable", { status: 404 });
  return new Response(null, { status: 308, headers: { Location: `/${cible}` } });
}
