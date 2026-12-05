"use client";

import { useEffect, useRef, useState } from "react";
import { interFont } from "@/lib/polices";
import { ApercuVisuel, signalerPret, usePremierGeste } from "./apercu-visuel";
import "./nexus-showcase.css";
import a from "./apercu-visuel.module.css";
import s from "./realisations.module.css";

type Instance = { play(): void; pause(): void; restart(): void; destroy(): void };

/* Le moteur, tel qu'il s'expose (`window.NexusShowcase`). Lu par une
   conversion locale plutôt qu'une déclaration globale : la copie de
   l'enveloppe livrée avec le moteur en déclare une autre. */
type Moteur = {
  mount: (
    el: HTMLElement,
    opts?: {
      logo?: string;
      controls?: boolean;
      autoplay?: boolean;
      layout?: (W: number) => { dW: number; pW: number; pTop: number; pLeft: number; H?: number };
    },
  ) => Instance;
};
const moteur = () => (window as unknown as { NexusShowcase?: Moteur }).NexusShowcase;

const SCRIPT = "/nexus/nexus-showcase.js";
const LOGO = "/nexus/assets/nexus-logo-silver.png";

/* Le moteur, chargé une seule fois, même s'il sert sur plusieurs pages
   visitées à la suite. */
let chargement: Promise<void> | null = null;
function chargerMoteur() {
  if (moteur()) return Promise.resolve();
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
 * Servie trois fois : dans le hero de `/realisations/nexus`, dans la
 * carte Nexus de `/realisations` et sur l'accueil.
 *
 * AVEC `apercu` (l'accueil et `/realisations`, 05/12/2026, audit SEO) :
 * l'image fixe de la Vue d'ensemble d'abord, et le moteur n'est chargé
 * qu'au premier geste du visiteur (voir `apercu-visuel.tsx`) : Google ne
 * lit plus son texte comme celui de la page.
 */
/* LA DISPOSITION ORDINATEUR À TOUTE LARGEUR (celle du moteur dès 480px) :
   l'ordinateur sur 86 % de la largeur, le téléphone sur 22 %, à droite. */
const ORDINATEUR = (W: number) => ({ dW: W * 0.86, pW: W * 0.22, pLeft: W - W * 0.22, pTop: W * 0.06 });

export function NexusShowcase({
  label,
  className,
  disposition = "auto",
  apercu,
}: {
  label: string;
  className?: string;
  /** `ordinateur` : la disposition ordinateur même sur un écran étroit (les
   *  cartes de `/realisations`, 29/11/2026 : sur téléphone, la disposition
   *  téléphone, plus haute, débordait de la carte). */
  disposition?: "auto" | "ordinateur";
  /** La description de l'image fixe montrée avant l'animation (la
   *  façade) ; sans, le moteur se monte tout de suite. */
  apercu?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const geste = usePremierGeste();
  const anime = !apercu || geste;
  const [pret, setPret] = useState(false);

  useEffect(() => {
    const hote = ref.current;
    if (!hote || !anime) return;
    let instance: Instance | undefined;
    let annule = false;
    let finPret: (() => void) | undefined;
    chargerMoteur()
      .then(() => {
        const m = moteur();
        if (annule || !m) return;
        instance = m.mount(hote, disposition === "ordinateur" ? { logo: LOGO, layout: ORDINATEUR } : { logo: LOGO });
        if (apercu) finPret = signalerPret(setPret);
      })
      .catch(() => {});
    return () => {
      annule = true;
      finPret?.();
      instance?.destroy();
    };
  }, [disposition, anime, apercu]);

  return (
    <div
      className={[s.nexus, s.fixe, disposition === "ordinateur" ? s.nexusOrdinateur : null, apercu ? a.avecApercu : null, interFont.variable, className].filter(Boolean).join(" ")}
      role="img"
      aria-label={label}
    >
      {/* Le contenu de l'illustration est décoratif : seul son nom est lu.
          Inerte : ses boutons et ses listes ne prennent ni la souris, ni
          la molette, ni le clavier (28/11/2026, demande d'Antonino : on
          faisait défiler l'illustration au lieu de la page). */}
      <div ref={ref} aria-hidden="true" inert className={apercu ? a.dessous : undefined} />
      {apercu ? <ApercuVisuel visuel="nexus" alt={apercu} pret={pret} /> : null}
    </div>
  );
}
