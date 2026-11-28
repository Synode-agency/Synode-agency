"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import s from "./service-detail.module.css";

/**
 * JUSQU'OÙ L'IA PEUT ALLER (page IA) : LA LISTE QUI SE DÉPLIE (28/11/2026,
 * choix d'Antonino ; trois pastilles avant, trop serrées sur téléphone).
 * Trois lignes, chacune avec un rond à cocher ; la ligne choisie se déplie
 * et montre sa phrase juste en dessous. Au départ, celle du milieu
 * (`depart`).
 *
 * Accessibilité : un groupe de boutons radio (`radiogroup`, `radio`,
 * `aria-checked`) ; au clavier, les flèches passent d'un choix à l'autre
 * (et Début, Fin). La phrase de chaque choix le décrit
 * (`aria-describedby`) ; celles des choix fermés sont cachées aux lecteurs
 * d'écran.
 */
export function ControleIa({
  libelle,
  options,
  depart,
}: {
  libelle: string;
  options: readonly { bouton: string; texte: string }[];
  depart: number;
}) {
  const [choix, setChoix] = useState(depart);
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const auClavier = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = options.length;
    const vers =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (choix + 1) % n
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (choix - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (vers < 0) return;
    e.preventDefault();
    setChoix(vers);
    boutons.current[vers]?.focus();
  };

  return (
    <div className={s.choix} role="radiogroup" aria-label={libelle} onKeyDown={auClavier}>
      {options.map((o, i) => {
        const ouvert = i === choix;
        return (
          <div key={o.bouton} className={s.choixLigne}>
            <button
              ref={(el) => {
                boutons.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={ouvert}
              aria-describedby={`${id}-texte-${i}`}
              tabIndex={ouvert ? 0 : -1}
              className={s.choixBouton}
              onClick={() => setChoix(i)}
            >
              <span className={s.rond} aria-hidden="true" />
              {o.bouton}
            </button>
            <div className={s.choixDepli} data-ouvert={ouvert ? "" : undefined} aria-hidden={!ouvert}>
              <div className={s.choixDepliInterieur}>
                <p id={`${id}-texte-${i}`} className={s.choixTexte}>
                  {o.texte}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
