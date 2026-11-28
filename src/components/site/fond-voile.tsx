import type { CSSProperties, ReactNode } from "react";
import { VOILES, type NomVoile } from "@/lib/voiles";
import { PauseHorsEcran } from "./pause-hors-ecran";
import s from "./fond-voile.module.css";

/**
 * LE FOND DES HEROS, SES LUEURS QUI RESPIRENT (28/11/2026, demandes
 * d'Antonino) : sur l'accueil, la page Services et les quatre pages de
 * service, les lueurs du voile bleu nuit bougent SANS FIN, TRÈS LENTEMENT
 * et très peu : on ne voit pas qu'elles bougent, mais elles bougent (« pas
 * un site de la NASA »). Remplace l'animation de 3 secondes à l'arrivée.
 *
 * Chaque lueur de la composition est sur son calque
 * (`public/fonds/calques/`, une forme floue par fichier, à sa place dans
 * la composition) ; chaque calque va de sa place à un léger écart, puis
 * revient, et ainsi de suite (`src/lib/voiles.ts`) : il s'agrandit un peu
 * depuis le coin le plus éloigné de sa lueur (`origine`, `echelle` : elle
 * glisse de 40 à 60px sur 1440 × 900) et sa lueur pâlit un peu
 * (`opacite`), en 19 à 28 secondes (`duree`), chacun à son rythme : leurs
 * couleurs se mêlent autrement d'un instant à l'autre, et l'ensemble ne se
 * répète jamais de la même façon. Agrandis, jamais rétrécis : le bord d'un
 * calque ne se voit jamais. Seules la transformation et l'opacité bougent
 * (rien à repeindre). Le grain est par-dessus, immobile.
 *
 * SUR UNE IMAGE (`image`, 28/11/2026, essai sur la page IA) : l'image
 * fait le fond et respire elle aussi, très lentement (elle s'approche à
 * peine et glisse de quelques pixels, en 32 secondes) ; les lueurs passent
 * dessus en mode « écran » (elles l'éclairent sans la couvrir), un peu
 * atténuées.
 *
 * Hors de l'écran, l'animation s'arrête (`PauseHorsEcran`). Sans
 * mouvement, le fond est fixe. Décoratif, sous le contenu du hero (qui doit
 * être un contexte d'empilement : `isolation: isolate`).
 */
export function FondVoile({
  voile,
  image,
}: {
  voile: NomVoile;
  image?: ReactNode;
}) {
  const { position, calques } = VOILES[voile];
  return (
    <div
      className={image ? `${s.fond} ${s.avecImage}` : s.fond}
      aria-hidden="true"
      style={{ "--voile-pos": position } as CSSProperties}
    >
      {image ? <div className={s.image}>{image}</div> : null}
      <div className={s.lueurs}>
        {calques.map((c) => (
          <span
            key={c.src}
            className={s.calque}
            style={
              {
                backgroundImage: `url(${c.src})`,
                "--origine": c.origine,
                "--echelle": c.echelle,
                "--opacite": c.opacite,
                "--duree": c.duree,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <span className={s.grain} />
      <PauseHorsEcran />
    </div>
  );
}
