"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/routes";
import type { BookingCopy } from "@/content";
import { creneauxDuMois, type JoursLibres } from "@/lib/cal-creneaux";
import c from "./calendrier.module.css";

/** Le créneau choisi : son début (ISO), son jour (« 2026-12-01 »), et de quoi le rappeler (« Mardi 1 décembre », « 08:00 », le fuseau). */
export type Creneau = { debut: string; jour: string; date: string; heure: string; fuseau: string };

const deux = (n: number) => String(n).padStart(2, "0");
const cleMois = (d: Date) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}`;
const cleJour = (d: Date) => `${cleMois(d)}-${deux(d.getDate())}`;
const decaler = (mois: string, n: number) => {
  const [a, m] = mois.split("-").map(Number);
  return cleMois(new Date(a, m - 1 + n, 1));
};
const dateDe = (jour: string) => {
  const [a, m, j] = jour.split("-").map(Number);
  return new Date(a, m - 1, j);
};
const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
/** En dessous, les heures passent sous le mois (voir `calendrier.module.css`). */
const ETROIT = 560;

/**
 * NOTRE CALENDRIER (29/11/2026, demande d'Antonino : dans l'agenda de
 * Cal.com, le mois et les heures gardaient leur largeur, 480 et 280px, au
 * milieu d'une carte de 1 280px). Il lit les créneaux libres chez Cal.com
 * (`creneauxDuMois`) et les montre à la manière du site :
 *
 * - à gauche, le mois sur toute la largeur, en cases basses ; les jours
 *   libres en verre clair, le jour choisi en bleu, aujourd'hui souligné ;
 * - à droite, les heures du jour choisi sur deux colonnes, qui défilent ;
 *   le premier jour libre est choisi d'avance ;
 * - étroit (téléphone, tablette), les heures passent sous le mois et tout
 *   défile dans la carte.
 *
 * Le clic sur une heure passe la main à Cal.com pour le formulaire
 * (`onChoisir`). Si les créneaux ne viennent pas, `onErreur` : l'agenda
 * complet de Cal.com prend la place. Caché (`cache`) pendant le formulaire,
 * il garde le mois et le jour choisis pour « Changer de créneau ».
 */
export function CalendrierContact({
  locale,
  copy,
  compte,
  evenement,
  cache,
  onChoisir,
  onErreur,
}: {
  locale: Locale;
  copy: BookingCopy;
  compte: string;
  evenement: string;
  cache: boolean;
  onChoisir: (creneau: Creneau) => void;
  onErreur: () => void;
}) {
  const langue = locale === "fr" ? "fr-BE" : "en-GB";
  /* Le jour d'aujourd'hui et le fuseau du visiteur, lus une fois (le
     calendrier n'existe que dans le navigateur, après le clic). */
  const [depart] = useState(() => {
    const maintenant = new Date();
    const fuseau = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Brussels";
    const nom = new Intl.DateTimeFormat(langue, { timeZoneName: "longGeneric", timeZone: fuseau })
      .formatToParts(maintenant)
      .find((p) => p.type === "timeZoneName")?.value;
    return { jour: cleJour(maintenant), mois: cleMois(maintenant), fuseau, nomFuseau: nom || fuseau };
  });
  const { fuseau } = depart;
  const [mois, setMois] = useState(depart.mois);
  const [donnees, setDonnees] = useState<Record<string, JoursLibres>>({});
  const [choix, setChoix] = useState<string | null>(null);
  /* Au premier affichage, un mois sans créneau passe au suivant (deux fois
     au plus) ; plus après un choix du visiteur. */
  const avance = useRef(2);
  const titre = useRef<HTMLParagraphElement>(null);
  const disposition = useRef<HTMLDivElement>(null);
  const heures = useRef<HTMLDivElement>(null);

  const formats = useMemo(
    () => ({
      mois: new Intl.DateTimeFormat(langue, { month: "long", year: "numeric" }),
      jour: new Intl.DateTimeFormat(langue, { weekday: "long", day: "numeric", month: "long" }),
      semaine: new Intl.DateTimeFormat(langue, { weekday: "short" }),
      heure: new Intl.DateTimeFormat(langue, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: fuseau }),
    }),
    [langue, fuseau],
  );
  /* Lundi à dimanche (le 1er janvier 2024 était un lundi). */
  const semaine = useMemo(
    () => Array.from({ length: 7 }, (_, i) => formats.semaine.format(new Date(2024, 0, 1 + i)).replace(/\.$/, "")),
    [formats],
  );

  /* Le focus arrive sur le mois à l'ouverture (le bouton cliqué a disparu). */
  useEffect(() => {
    titre.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (donnees[mois]) return;
    const arret = new AbortController();
    creneauxDuMois({ compte, evenement }, mois, fuseau, arret.signal).then(
      (jours) => {
        setDonnees((d) => ({ ...d, [mois]: jours }));
        if (avance.current > 0 && Object.keys(jours).length === 0) {
          avance.current -= 1;
          setMois(decaler(mois, 1));
        }
      },
      () => {
        if (!arret.signal.aborted) onErreur();
      },
    );
    return () => arret.abort();
  }, [mois, donnees, compte, evenement, fuseau, onErreur]);

  const jours = donnees[mois];
  const premier = jours ? (Object.keys(jours).sort()[0] ?? null) : null;
  const jourActif = choix && jours?.[choix] ? choix : premier;

  const [annee, numeroMois] = mois.split("-").map(Number);
  const decalage = (new Date(annee, numeroMois - 1, 1).getDay() + 6) % 7;
  const nbJours = new Date(annee, numeroMois, 0).getDate();
  const cases: (number | null)[] = [...Array<null>(decalage).fill(null), ...Array.from({ length: nbJours }, (_, i) => i + 1)];

  const aller = (n: number) => {
    avance.current = 0;
    setChoix(null);
    setMois(decaler(mois, n));
  };
  const choisirJour = (jour: string) => {
    avance.current = 0;
    setChoix(jour);
    /* Étroit : les heures sont sous le mois ; on y descend, dans la carte. */
    const boite = disposition.current;
    const cible = heures.current;
    if (boite && cible && boite.clientWidth < ETROIT) {
      const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => boite.scrollTo({ top: cible.offsetTop, behavior: doux ? "smooth" : "auto" }));
    }
  };

  const libelleJour = jourActif ? majuscule(formats.jour.format(dateDe(jourActif))) : "";
  const fr = locale === "fr";

  return (
    <div className={c.calendrier} hidden={cache}>
      <div ref={disposition} className={c.disposition}>
        <div className={c.mois}>
          <div className={c.moisEntete}>
            <p ref={titre} id="agenda-mois" className={c.moisTitre} tabIndex={-1} aria-live="polite">
              {majuscule(formats.mois.format(new Date(annee, numeroMois - 1, 1)))}
            </p>
            <div className={c.fleches}>
              <button type="button" className={c.fleche} onClick={() => aller(-1)} disabled={mois <= depart.mois} aria-label={copy.moisPrecedent}>
                <ChevronLeft aria-hidden />
              </button>
              <button type="button" className={c.fleche} onClick={() => aller(1)} aria-label={copy.moisSuivant}>
                <ChevronRight aria-hidden />
              </button>
            </div>
          </div>
          <div className={c.semaine} aria-hidden="true">
            {semaine.map((j, i) => (
              <span key={i}>{j}</span>
            ))}
          </div>
          <div className={c.jours} role="group" aria-labelledby="agenda-mois" aria-busy={!jours}>
            {cases.map((n, i) => {
              if (n === null) return <span key={`vide-${i}`} />;
              const cle = `${mois}-${deux(n)}`;
              const libre = !!jours?.[cle];
              const choisi = cle === jourActif;
              return (
                <button
                  key={cle}
                  type="button"
                  className={c.jour}
                  disabled={!libre}
                  onClick={() => choisirJour(cle)}
                  aria-pressed={libre ? choisi : undefined}
                  aria-label={majuscule(formats.jour.format(dateDe(cle)))}
                  data-libre={libre ? "" : undefined}
                  data-choisi={choisi ? "" : undefined}
                  data-aujourdhui={cle === depart.jour ? "" : undefined}
                >
                  {n}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={heures} className={c.heures}>
          <p id="agenda-jour" className={c.jourTitre} tabIndex={-1} data-focus-retour="">
            {jours ? libelleJour || copy.aucunJour : " "}
          </p>
          {!jours ? (
            <p className={c.etat} role="status">
              {copy.chargementCreneaux}
            </p>
          ) : jourActif ? (
            <div className={c.listeHeures} role="group" aria-labelledby="agenda-jour">
              {jours[jourActif].map((debut) => {
                const heure = formats.heure.format(new Date(debut));
                return (
                  <button
                    key={debut}
                    type="button"
                    className={c.heure}
                    onClick={() => onChoisir({ debut, jour: jourActif, date: libelleJour, heure, fuseau: depart.nomFuseau })}
                  >
                    {heure}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className={c.vide}>
              <button type="button" className={c.suivant} onClick={() => aller(1)}>
                {copy.voirMoisSuivant}
                <ChevronRight aria-hidden />
              </button>
            </div>
          )}
          <p className={c.fuseau}>
            {copy.fuseau}
            {fr ? " : " : ": "}
            {depart.nomFuseau}
          </p>
        </div>
      </div>
    </div>
  );
}
