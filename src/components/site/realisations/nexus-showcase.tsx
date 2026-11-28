"use client";

import { useEffect, useRef } from "react";
import { interFont } from "@/lib/polices";
import "./nexus-showcase.css";
import s from "./realisations.module.css";

type Instance = { play(): void; pause(): void; restart(): void; destroy(): void };

declare global {
  interface Window {
    NexusShowcase?: {
      mount: (el: HTMLElement, opts?: { logo?: string; controls?: boolean; autoplay?: boolean }) => Instance;
    };
  }
}

const SCRIPT = "/nexus/nexus-showcase.js";
const LOGO = "/nexus/assets/nexus-logo-silver.png";

/* Le moteur, chargé une seule fois, même s'il sert sur plusieurs pages
   visitées à la suite. */
let chargement: Promise<void> | null = null;
function chargerMoteur() {
  if (window.NexusShowcase) return Promise.resolve();
  if (!chargement) {
    chargement = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        chargement = null;
        reject(new Error("Nexus Showcase"));
      };
      document.body.appendChild(script);
    });
  }
  return chargement;
}

/**
 * L'ILLUSTRATION ANIMÉE DE NEXUS (28/11/2026, fiche « Pages Réalisations »,
 * § 7.1) : toute l'interface reconstruite en HTML, CSS et SVG (aucune
 * capture), l'ordinateur et le téléphone qui jouent en même temps. Le
 * moteur, livré prêt (`public/nexus/nexus-showcase.js`, ses styles isolés
 * sous `.nxs` dans `nexus-showcase.css`), ne tourne que dans le
 * navigateur : il se monte après l'affichage. Il se met lui-même en pause
 * hors de l'écran et reste fixe sur la Vue d'ensemble si le visiteur
 * demande moins de mouvement.
 *
 * Elle se regarde comme une vidéo : inerte, elle ne prend ni la souris,
 * ni la molette, ni le clavier. Sa police, Inter, est servie par le site
 * (`interFont`), jamais chargée depuis Google. La place de l'illustration est réservée avant son
 * montage (`.nexus`), pour que rien ne saute.
 *
 * Servie deux fois : dans le hero de `/realisations/nexus` et dans la
 * carte Nexus de `/realisations`.
 */
export function NexusShowcase({ label, className }: { label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hote = ref.current;
    if (!hote) return;
    let instance: Instance | undefined;
    let annule = false;
    chargerMoteur()
      .then(() => {
        if (annule || !window.NexusShowcase) return;
        instance = window.NexusShowcase.mount(hote, { logo: LOGO });
      })
      .catch(() => {});
    return () => {
      annule = true;
      instance?.destroy();
    };
  }, []);

  return (
    <div className={[s.nexus, s.fixe, interFont.variable, className].filter(Boolean).join(" ")} role="img" aria-label={label}>
      {/* Le contenu de l'illustration est décoratif : seul son nom est lu.
          Inerte : ses boutons et ses listes ne prennent ni la souris, ni
          la molette, ni le clavier (28/11/2026, demande d'Antonino : on
          faisait défiler l'illustration au lieu de la page). */}
      <div ref={ref} aria-hidden="true" inert />
    </div>
  );
}
