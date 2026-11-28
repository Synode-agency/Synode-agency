"use client";

import { useEffect, useRef } from "react";

/**
 * MET EN PAUSE LES ANIMATIONS D'UN BLOC QUAND IL N'EST PLUS À L'ÉCRAN
 * (28/11/2026) : posé dans le fond animé d'un hero (`FondVoile`), il donne
 * `data-pause` à son parent tant que celui-ci est hors de l'écran ; la
 * feuille de style y suspend les animations. Rien ne tourne pour rien, sur
 * un téléphone surtout.
 */
export function PauseHorsEcran() {
  const repere = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bloc = repere.current?.parentElement;
    if (!bloc) return;
    const observateur = new IntersectionObserver(([e]) => bloc.toggleAttribute("data-pause", !e.isIntersecting));
    observateur.observe(bloc);
    return () => {
      observateur.disconnect();
      bloc.removeAttribute("data-pause");
    };
  }, []);

  return <span ref={repere} hidden />;
}
