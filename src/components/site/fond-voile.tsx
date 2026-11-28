import type { CSSProperties } from "react";
import { VOILES, type NomVoile } from "@/lib/voiles";
import s from "./fond-voile.module.css";

/**
 * LE FOND DES HEROS, SES LUEURS QUI SE POSENT À L'ARRIVÉE (28/11/2026,
 * demandes d'Antonino) : sur l'accueil, la page Services et les quatre
 * pages de service, les lueurs du voile bleu nuit bougent et changent un
 * peu de couleur, lentement, pendant 3 secondes, puis s'arrêtent sur le
 * fond de la page, celui d'avant, qui reste fixe.
 *
 * Chaque lueur de la composition est sur son calque
 * (`public/fonds/calques/`, une forme floue par fichier, à la même place que
 * dans la composition d'origine) ; chaque calque part très légèrement
 * agrandi depuis le coin le plus éloigné de sa lueur (`origine`,
 * `echelle`, `src/lib/voiles.ts`) et revient à sa taille : sa lueur glisse
 * de 90 à 120px (sur 1440 × 900) vers ce coin. Toutes convergent donc un
 * peu, chacune dans son sens. Agrandis, jamais rétrécis : le bord d'un
 * calque ne se voit jamais. EN MÊME TEMPS, SA COULEUR (même demande : « ça
 * ne se voit absolument pas ») : elle part de quelques degrés de teinte à
 * côté, plus vive ou plus pâle (`teinte`, `intensite`, `opacite`), et
 * rejoint sa couleur exacte. Le grain est par-dessus, immobile.
 *
 * Décoratif, sous le contenu du hero (qui doit être un contexte
 * d'empilement : `isolation: isolate`). Sans mouvement, le fond est fixe
 * d'emblée.
 */
export function FondVoile({ voile }: { voile: NomVoile }) {
  const { position, calques } = VOILES[voile];
  return (
    <div className={s.fond} aria-hidden="true" style={{ "--voile-pos": position } as CSSProperties}>
      {calques.map((c) => (
        <span
          key={c.src}
          className={s.calque}
          style={
            {
              backgroundImage: `url(${c.src})`,
              "--origine": c.origine,
              "--echelle": c.echelle,
              "--teinte": c.teinte,
              "--intensite": c.intensite,
              "--opacite": c.opacite,
            } as CSSProperties
          }
        />
      ))}
      <span className={s.grain} />
    </div>
  );
}
