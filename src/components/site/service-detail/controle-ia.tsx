"use client";

import { useState } from "react";
import s from "./service-detail.module.css";

/**
 * JUSQU'OÙ L'IA PEUT ALLER (page IA, 28/11/2026) : un sélecteur à trois
 * positions, en pilule (le choix en bleu nuit, texte blanc), et sous lui
 * le texte du choix, en grand. Au départ, la position du milieu
 * (`depart`). Chaque bouton dit s'il est choisi (`aria-pressed`) ; le texte
 * est annoncé quand il change.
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
  return (
    <div className={s.controle}>
      <div className={s.segment} role="group" aria-label={libelle}>
        {options.map((o, i) => (
          <button key={o.bouton} type="button" className={s.segmentBouton} aria-pressed={i === choix} onClick={() => setChoix(i)}>
            {o.bouton}
          </button>
        ))}
      </div>
      <p className={s.controleTexte} aria-live="polite">
        <span key={choix} className={s.controleFondu}>
          {options[choix].texte}
        </span>
      </p>
    </div>
  );
}
