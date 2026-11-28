"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import s from "./service-detail.module.css";

type Cas = { onglet: string; description: string; savoirFaire: string; exemple: string };

/**
 * LES CAS D'USAGE EN ONGLETS (page IA, 28/11/2026) : un seul encadré
 * gris ; en haut, la barre des quatre onglets (l'onglet choisi sur fond
 * blanc, comme un bouton enfoncé : on voit tout de suite que c'est
 * cliquable) ; dessous, le cas choisi, empilé et aligné à gauche. Le cas
 * change dans un léger fondu.
 *
 * Accessibilité : `tablist`, `tab`, `tabpanel` ; au clavier, les flèches
 * gauche et droite (et Début, Fin) passent d'un onglet à l'autre.
 */
export function OngletsCas({
  libelle,
  etiquettes,
  cas,
}: {
  libelle: string;
  etiquettes: { savoirFaire: string; exemple: string };
  cas: readonly Cas[];
}) {
  const [actif, setActif] = useState(0);
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const choisi = cas[actif];

  const auClavier = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = cas.length;
    const vers =
      e.key === "ArrowRight" ? (actif + 1) % n : e.key === "ArrowLeft" ? (actif - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (vers < 0) return;
    e.preventDefault();
    setActif(vers);
    boutons.current[vers]?.focus();
  };

  return (
    <div className={s.encadreCas}>
      <div className={s.onglets} role="tablist" aria-label={libelle} onKeyDown={auClavier}>
        {cas.map((c, i) => (
          <button
            key={c.onglet}
            ref={(el) => {
              boutons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-onglet-${i}`}
            aria-selected={i === actif}
            aria-controls={`${id}-panneau`}
            tabIndex={i === actif ? 0 : -1}
            className={s.onglet}
            onClick={() => setActif(i)}
          >
            {c.onglet}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panneau`} aria-labelledby={`${id}-onglet-${actif}`} className={s.panneau} tabIndex={0}>
        {/* Une clé par cas : le contenu est remplacé, et rejoue son fondu. */}
        <div key={actif} className={s.panneauContenu}>
          <h3 className={s.casTitre}>{choisi.onglet}</h3>
          <p className={s.casDescription}>{choisi.description}</p>
          <div className={s.casBloc}>
            <p className={s.petiteEtiquette}>{etiquettes.savoirFaire}</p>
            <p className={s.casSavoirFaire}>{choisi.savoirFaire}</p>
          </div>
          <div className={s.casBloc}>
            <p className={s.petiteEtiquette}>{etiquettes.exemple}</p>
            <p className={s.casExemple}>{choisi.exemple}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
