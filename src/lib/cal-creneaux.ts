/**
 * LES CRÉNEAUX LIBRES DE L'AGENDA, LUS CHEZ CAL.COM (29/11/2026, page
 * Contact) : la page dessine son propre calendrier (voir
 * `CalendrierContact`) et ne demande à Cal.com que ses disponibilités, par
 * son API publique (version 2, sans clé, ouverte aux navigateurs). Rien
 * n'est envoyé d'autre que le lien de l'agenda, le mois et le fuseau
 * horaire, et la réponse ne laisse aucun cookie (`credentials: "omit"`).
 *
 * Si l'API ne répond pas ou change de forme, la fonction échoue : la page
 * affiche alors l'agenda complet de Cal.com à la place.
 */

const API = "https://api.cal.com/v2/slots";
const VERSION = "2024-09-04";

/** Les créneaux libres d'un mois : pour chaque jour (« 2026-12-01 »), le début de chaque créneau (ISO, avec son décalage). */
export type JoursLibres = Record<string, string[]>;

/** « synode-agency-k4c8xl/30min » : le compte et l'événement ; `null` pour un lien d'une autre forme (une équipe…). */
export function lireLienCal(lien: string): { compte: string; evenement: string } | null {
  const parties = lien.split("/").filter(Boolean);
  return parties.length === 2 ? { compte: parties[0], evenement: parties[1] } : null;
}

/** « 2026-12 » → les créneaux libres de décembre 2026, dans le fuseau donné. */
export async function creneauxDuMois(
  { compte, evenement }: { compte: string; evenement: string },
  mois: string,
  fuseau: string,
  signal?: AbortSignal,
): Promise<JoursLibres> {
  const [annee, m] = mois.split("-").map(Number);
  const dernier = new Date(annee, m, 0).getDate();
  const params = new URLSearchParams({
    username: compte,
    eventTypeSlug: evenement,
    start: `${mois}-01`,
    end: `${mois}-${String(dernier).padStart(2, "0")}`,
    timeZone: fuseau,
  });
  const reponse = await fetch(`${API}?${params}`, {
    headers: { "cal-api-version": VERSION },
    credentials: "omit",
    signal,
  });
  if (!reponse.ok) throw new Error(`Cal.com : ${reponse.status}`);
  const corps: unknown = await reponse.json();
  const donnees = (corps as { data?: unknown })?.data;
  if (!donnees || typeof donnees !== "object" || Array.isArray(donnees)) throw new Error("Cal.com : réponse inattendue");

  const jours: JoursLibres = {};
  for (const [jour, liste] of Object.entries(donnees as Record<string, unknown>)) {
    if (!jour.startsWith(mois) || !Array.isArray(liste)) continue;
    const debuts = liste
      .map((c) => (c as { start?: unknown })?.start)
      .filter((d): d is string => typeof d === "string" && !Number.isNaN(Date.parse(d)));
    if (debuts.length) jours[jour] = debuts;
  }
  return jours;
}
