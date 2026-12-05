"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import a from "./apercu-visuel.module.css";

/**
 * LA FAÇADE DES VISUELS ANIMÉS (05/12/2026, audit SEO, choix 2 d'Antonino).
 *
 * Sur l'accueil et sur `/realisations`, les visuels de Nexus et de Coory
 * faisaient 61 % du texte de l'accueil (Google les lisait comme le texte de
 * la page, en français même sur `/en`). Ils s'y montrent donc d'abord en
 * IMAGE FIXE, la même que leur image sans mouvement (Nexus : la Vue
 * d'ensemble ; Coory : l'instant 21,5 s), et l'animation ne se monte qu'au
 * PREMIER GESTE du visiteur (souris, défilement, doigt, clavier), ce que
 * le robot de Google ne fait jamais. Elle arrive alors sous l'image, qui
 * s'efface en fondu puis disparaît.
 *
 * Sous `prefers-reduced-motion`, l'animation ne se monte pas : l'image
 * reste, et c'est déjà ce que montraient les deux visuels sans mouvement.
 * Les études de cas gardent leur visuel tel quel (pas d'`apercu`).
 */

/* LES IMAGES, capturées le 05/12/2026 sur `/realisations` (racine de 796px,
   écran 1920 en densité 2), sur fond transparent : leurs ombres dépassent
   de la racine, d'où les marges, en px pour cette largeur de 796. */
const BASE = 796;
const APERCUS = {
  nexus: { src: "/images/realisations/apercu-nexus.png", largeur: 1736, hauteur: 980, gauche: 38, haut: 18, droite: 34 },
  coory: { src: "/images/realisations/apercu-coory.png", largeur: 1708, hauteur: 1110, gauche: 28, haut: 0, droite: 30 },
} as const;
export type VisuelAnime = keyof typeof APERCUS;

/* LE PREMIER GESTE, commun à tous les visuels de la page et gardé d'une
   page à l'autre : après lui, un visuel monté plus tard s'anime tout de
   suite. Sans mouvement, un geste ne compte pas (l'image reste). */
const GESTES = ["scroll", "wheel", "touchstart", "pointerdown", "pointermove", "keydown"] as const;
let gesteFait = false;
let sansMouvement: MediaQueryList | null = null;
const abonnes = new Set<() => void>();
const ecouter = (oui: boolean) => {
  for (const g of GESTES) {
    if (oui) window.addEventListener(g, surGeste, { capture: true, passive: true });
    else window.removeEventListener(g, surGeste, { capture: true });
  }
};
function surGeste() {
  sansMouvement ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  if (sansMouvement.matches) return;
  gesteFait = true;
  ecouter(false);
  abonnes.forEach((f) => f());
}
function abonner(f: () => void) {
  abonnes.add(f);
  if (!gesteFait && abonnes.size === 1) ecouter(true);
  return () => {
    abonnes.delete(f);
    if (!gesteFait && abonnes.size === 0) ecouter(false);
  };
}
/** Vrai après le premier geste du visiteur (jamais côté serveur). */
export function usePremierGeste() {
  return useSyncExternalStore(
    abonner,
    () => gesteFait,
    () => false,
  );
}

/** L'image fixe, posée sur la racine du visuel (qui doit être positionnée). */
export function ApercuVisuel({ visuel, alt, pret }: { visuel: VisuelAnime; alt: string; pret: boolean }) {
  const [retire, setRetire] = useState(false);
  /* Une fois l'animation prête : le fondu, puis l'image quitte la page. */
  useEffect(() => {
    if (!pret) return;
    const t = window.setTimeout(() => setRetire(true), 450);
    return () => window.clearTimeout(t);
  }, [pret]);
  if (retire) return null;
  const v = APERCUS[visuel];
  return (
    <Image
      src={v.src}
      width={v.largeur}
      height={v.hauteur}
      alt={alt}
      sizes="(max-width: 1024px) 100vw, 50vw"
      className={pret ? `${a.apercu} ${a.efface}` : a.apercu}
      /* Les marges sont en % de la LARGEUR de la racine (même en haut) :
         l'image suit le visuel à toutes les tailles. */
      style={{
        width: `${((BASE + v.gauche + v.droite) / BASE) * 100}%`,
        marginLeft: `${(-v.gauche / BASE) * 100}%`,
        marginTop: `${(-v.haut / BASE) * 100}%`,
      }}
    />
  );
}

/** Appelle `pret(true)` deux images après le montage : l'animation est
 *  peinte sous l'image avant le fondu. */
export function signalerPret(pret: (v: boolean) => void) {
  let r2 = 0;
  const r1 = requestAnimationFrame(() => {
    r2 = requestAnimationFrame(() => pret(true));
  });
  return () => {
    cancelAnimationFrame(r1);
    cancelAnimationFrame(r2);
  };
}
