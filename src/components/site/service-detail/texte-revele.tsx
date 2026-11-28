"use client";

import { Fragment, useEffect, useRef, type RefObject } from "react";
import { decouper, type Mot } from "./accentue";
import s from "./service-detail.module.css";

const SANS_MOUVEMENT = "(prefers-reduced-motion: reduce)";
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * LE TEXTE QUI S'ÉCLAIRE MOT PAR MOT AU DÉFILEMENT (pages de service,
 * 28/11/2026), comme « Notre approche » de l'accueil, sans scène fixée :
 * chaque mot passe d'une opacité de 0,16 à 1 à mesure que le texte monte
 * dans l'écran. La progression va de 0, quand le haut du texte passe à
 * 80 % de la hauteur de l'écran, à 1 quand son bas atteint 65 % ; le mot
 * de rang i s'allume quand (i + 0,5) / n la dépasse.
 *
 * Rendu côté serveur tout allumé : sans script, le texte se lit. Le script
 * pose `data-pret`, qui éteint les mots pas encore atteints. Sans
 * mouvement, tout reste allumé.
 *
 * `surAllumage` reçoit le nombre de mots allumés à chaque changement (les
 * conseils de la page Développement s'en servent).
 */
function useRevele(ref: RefObject<HTMLElement | null>, surAllumage?: (allumes: number) => void) {
  const rappel = useRef(surAllumage);
  useEffect(() => {
    rappel.current = surAllumage;
  });

  useEffect(() => {
    const texte = ref.current;
    if (!texte) return;
    const mots = Array.from(texte.querySelectorAll<HTMLElement>("[data-mot]"));
    const n = mots.length;
    const reduit = window.matchMedia(SANS_MOUVEMENT);
    let raf = 0;
    let dernier = -1;

    const maj = () => {
      raf = 0;
      let allumes = n;
      if (reduit.matches) {
        texte.removeAttribute("data-pret");
      } else {
        texte.setAttribute("data-pret", "");
        const r = texte.getBoundingClientRect();
        const h = window.innerHeight;
        const p = clamp((h * 0.8 - r.top) / (r.height + h * 0.15));
        allumes = Math.max(0, Math.min(n, Math.floor(p * n + 0.5)));
      }
      if (allumes === dernier) return;
      dernier = allumes;
      mots.forEach((m, i) => m.toggleAttribute("data-allume", i < allumes));
      rappel.current?.(allumes);
    };
    const demander = () => {
      if (!raf) raf = requestAnimationFrame(maj);
    };

    maj();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    reduit.addEventListener("change", demander);
    return () => {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      reduit.removeEventListener("change", demander);
      cancelAnimationFrame(raf);
      texte.removeAttribute("data-pret");
    };
  }, [ref]);
}

/* Les mots, chacun dans son enveloppe ; ceux d'un passage entre
   astérisques en Instrument Serif italique bleu. */
function lesMots(mots: readonly Mot[]) {
  return mots.map((mot, i) => (
    <Fragment key={i}>
      {i > 0 ? " " : null}
      <span className={mot.accent ? `${s.mot} ${s.motAccent}` : s.mot} data-mot="">
        {mot.texte}
      </span>
    </Fragment>
  ));
}

const TAILLES = { m: s.reveleM, l: s.reveleL, xl: s.reveleXl } as const;

/** Un texte qui s'éclaire au défilement. */
export function TexteRevele({
  texte,
  taille,
  className,
}: {
  texte: string;
  taille: keyof typeof TAILLES;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  useRevele(ref);
  return (
    <p ref={ref} className={[s.revele, TAILLES[taille], className].filter(Boolean).join(" ")}>
      {lesMots(decouper(texte))}
    </p>
  );
}

/** Les trois petits traits au-dessus d'un texte qui s'éclaire (décoratifs). */
export function Traits({ className }: { className?: string }) {
  return (
    <div className={className ? `${s.traits} ${className}` : s.traits} aria-hidden="true">
      <span className={s.traitActif} />
      <span />
      <span />
    </div>
  );
}

/**
 * LE TEXTE ET NOS CONSEILS (page Développement) : à gauche, le texte qui
 * s'éclaire ; à droite, quatre conseils, presque effacés, dont chacun
 * apparaît AU MOMENT où son mot clé s'allume (« outil du marché » → le
 * premier, « intégration » → le deuxième…). Les mots clés sont les
 * passages entre astérisques du texte, dans l'ordre des conseils.
 */
export function ConseilRevele({
  texte,
  etiquette,
  conseils,
}: {
  texte: string;
  etiquette: string;
  conseils: readonly { besoin: string; reponse: string }[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const lignes = useRef<(HTMLLIElement | null)[]>([]);
  const asideRef = useRef<HTMLDivElement>(null);
  const mots = decouper(texte);
  /* Le rang du dernier mot de chaque mot clé. */
  const derniers = conseils.map((_, k) => mots.reduce((dernier, mot, i) => (mot.groupe === k ? i : dernier), -1));

  useRevele(ref, (allumes) => {
    const aside = asideRef.current;
    if (!aside) return;
    aside.toggleAttribute("data-pret", ref.current?.hasAttribute("data-pret") ?? false);
    lignes.current.forEach((li, k) => li?.toggleAttribute("data-visible", derniers[k] >= 0 && derniers[k] < allumes));
  });

  return (
    <div className={s.conseilGrille} data-rv-fixe="">
      <div className={s.conseilTexte}>
        <Traits />
        <p ref={ref} className={`${s.revele} ${s.reveleM}`}>
          {lesMots(mots)}
        </p>
      </div>
      <div ref={asideRef} className={s.conseilAside}>
        <p className={s.petiteEtiquette}>{etiquette}</p>
        <ul className={s.conseilLignes}>
          {conseils.map((c, k) => (
            <li
              key={c.besoin}
              ref={(el) => {
                lignes.current[k] = el;
              }}
              className={s.conseilLigne}
            >
              <span className={s.conseilBesoin}>{c.besoin}</span>
              <span className={s.conseilReponse}>
                <span className={s.conseilFleche} aria-hidden="true">
                  →
                </span>
                {c.reponse}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
