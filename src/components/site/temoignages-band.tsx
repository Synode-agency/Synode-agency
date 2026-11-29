import { Band } from "@/components/site/shell";
import { Temoignages } from "@/components/site/temoignages";
import { accentFont } from "@/lib/polices";
import { getContent, type Locale } from "@/content";

/**
 * LA SECTION « CE QU'EN DISENT NOS CLIENTS » (le slider de l'accueil, 25 et
 * 26/11/2026), la même sur l'accueil, la page Services et À propos
 * (29/11/2026, demande d'Antonino) : mêmes avis (`home.temoignages`), même
 * composant, même bande `#temoignages`. Elle se pose dans le bleu nuit de
 * fin de page : la section qui pose ce bleu nuit (`SectionNuit`) la cite
 * dans `aussi`.
 *
 * En ligne (`next build`), seulement les avis validés par les clients ;
 * en local (`next dev`), tous. Sans avis validé, pas de section.
 */
export function TemoignagesBand({ locale }: { locale: Locale }) {
  const { temoignages } = getContent(locale).home;
  const avis = temoignages.items.filter((item) => item.valide || process.env.NODE_ENV === "development");
  if (avis.length === 0) return null;
  return (
    <Band id="temoignages" className={`rf-section ${accentFont.variable}`}>
      <Temoignages
        titre={temoignages.title}
        accent={temoignages.accent}
        items={avis}
        precedent={temoignages.precedent}
        suivant={temoignages.suivant}
      />
    </Band>
  );
}
