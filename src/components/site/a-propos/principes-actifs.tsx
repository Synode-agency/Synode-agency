"use client";

import { useEffect, useRef } from "react";
import s from "./a-propos.module.css";

/* Le bloc actif : le dernier dont le haut a passé 55 % de la hauteur de
   l'écran (la règle des flux de la page Intégration, `FluxBlocs`). */
const SEUIL = 0.55;

/**
 * LES QUATRE PRINCIPES (« Ce qui guide chaque projet », page À propos,
 * 29/11/2026) : à droite du titre qui reste à l'écran, le bloc qu'on lit
 * est net, les autres s'estompent (`data-actif`). Sans script, sur tablette
 * et téléphone, tous restent nets (la feuille de style ne les estompe
 * qu'avec `data-pret`, dès 1025px).
 */
export function PrincipesActifs({ items }: { items: readonly { titre: string; sousTitre: string; texte: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const liste = ref.current;
    if (!liste) return;
    const blocs = Array.from(liste.children) as HTMLElement[];
    let raf = 0;
    const maj = () => {
      raf = 0;
      const limite = window.innerHeight * SEUIL;
      let actif = 0;
      blocs.forEach((bloc, i) => {
        if (bloc.getBoundingClientRect().top < limite) actif = i;
      });
      blocs.forEach((bloc, i) => bloc.toggleAttribute("data-actif", i === actif));
    };
    const demander = () => {
      if (!raf) raf = requestAnimationFrame(maj);
    };
    liste.setAttribute("data-pret", "");
    maj();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      cancelAnimationFrame(raf);
      liste.removeAttribute("data-pret");
    };
  }, []);

  return (
    <ol ref={ref} className={s.principes}>
      {items.map((p) => (
        <li key={p.titre} className={s.principe}>
          <h3 className={s.principeTitre}>{p.titre}</h3>
          <p className={s.principeSous}>{p.sousTitre}</p>
          <p className={s.principeTexte}>{p.texte}</p>
        </li>
      ))}
    </ol>
  );
}
