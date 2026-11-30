"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { path, ROUTES, type Locale } from "@/lib/routes";
import type { BookingCopy } from "@/content";
import { CHAMP_CAL_PROJET, lireProjet } from "@/lib/projet";
import { agendaCal } from "@/lib/cal-embed";
import { lireLienCal } from "@/lib/cal-creneaux";
import { bookingUrl, lienCal } from "@/components/site/booking";
import { CalendrierContact, type Creneau } from "./calendrier-contact";
import s from "./contact.module.css";

/* La phrase du projet, écrite dans l'appel final des autres pages : lue
   dans le navigateur, sans état ni effet (rien côté serveur). */
const suivreRien = () => () => {};
const rienCoteServeur = () => null;

const PHOTOS = [
  { src: "/equipe/AntoEquipe.webp", position: "50% 20%" },
  { src: "/equipe/KillianEquipe.webp", position: "50% 15%" },
] as const;

/** L'espace de noms de l'agenda dans le script de Cal.com (un nouveau, numéroté, à chaque chargement). */
const ESPACE = "decouverte";

/* LES COULEURS DE L'AGENDA : EN VERRE, COMME LA CARTE (29/11/2026, demande
   d'Antonino : « trop bleu ») : le fond de Cal.com transparent (la carte
   de verre se voit à travers), les jours disponibles et les créneaux en
   blanc très léger, des gris neutres pour les textes ; seul le jour choisi
   garde le bleu du site. */
const COULEURS = {
  "cal-brand": "#4A78C8",
  "cal-brand-emphasis": "#3A64AE",
  "cal-brand-text": "#FFFFFF",
  "cal-bg": "transparent",
  "cal-bg-emphasis": "rgba(255,255,255,.07)",
  "cal-bg-subtle": "rgba(255,255,255,.045)",
  "cal-bg-muted": "transparent",
  "cal-text": "#D5DBE5",
  "cal-text-emphasis": "#FFFFFF",
  "cal-text-subtle": "#9AA3B4",
  "cal-text-muted": "#5C6474",
  "cal-border": "rgba(255,255,255,.1)",
  "cal-border-subtle": "rgba(255,255,255,.08)",
  "cal-border-booker": "transparent",
  "cal-border-booker-width": "1px",
  radius: "10px",
};

/**
 * L'AGENDA DE LA PAGE CONTACT (29/11/2026, fiche d'Antonino) : le même lien
 * Cal.com que `Booking` (`NEXT_PUBLIC_CAL_LINK`), la phrase du projet
 * transmise à Cal.com, et RIEN N'EST DEMANDÉ À CAL.COM AVANT LE CLIC. Dans
 * une carte aux couleurs du site :
 *
 * - en haut, le bandeau du site (les deux fondateurs, « Appel découverte ·
 *   30 min », « Visio · Google Meet ») ;
 * - avant le clic : le titre, la phrase et le bouton « Afficher les
 *   créneaux » ; aucun faux calendrier ;
 * - au clic, NOTRE CALENDRIER (`CalendrierContact`, 29/11/2026, demande
 *   d'Antonino : celui de Cal.com gardait sa largeur au milieu de la
 *   carte), qui lit les créneaux libres chez Cal.com ;
 * - le clic sur une heure charge le FORMULAIRE DE CAL.COM sur ce créneau,
 *   par son script officiel (`agendaCal`), aux couleurs du site, sous une
 *   ligne qui rappelle le créneau et permet d'en changer ;
 * - si les créneaux ne viennent pas (Cal.com injoignable, son API changée),
 *   l'agenda complet de Cal.com prend la place (vue « secours ») ;
 * - en pied de carte, la phrase sur les cookies de Cal.com et le lien
 *   direct.
 */
export function AgendaContact({ locale, copy }: { locale: Locale; copy: BookingCopy }) {
  /* Le rendez-vous Cal.com dans la langue de la page (`lienCal`). */
  const url = bookingUrl(lienCal(locale));
  const projet = useSyncExternalStore(suivreRien, lireProjet, rienCoteServeur);
  if (url && projet) url.searchParams.set(CHAMP_CAL_PROJET, projet);
  /* Le chemin de l'événement (« synode/30min »), sans `/embed`. */
  const lien = url ? url.pathname.replace(/^\/+|\/+$/g, "").replace(/\/embed$/, "") : "";
  const compteCal = lien ? lireLienCal(lien) : null;

  const [vue, setVue] = useState<"ferme" | "calendrier" | "formulaire" | "secours">("ferme");
  const [creneau, setCreneau] = useState<Creneau | null>(null);
  const [calPret, setCalPret] = useState(false);
  /* SUR ORDINATEUR, L'AGENDA OUVERT PREND TOUT LE HERO (29/11/2026, demande
     d'Antonino) : le texte glisse vers la gauche et s'efface, la carte
     s'élargit. La mise en page suit `data-agrandi` (`contact.module.css`) ;
     « Réduire » ramène le texte. Sur tablette et téléphone, rien ne change. */
  const [agrandi, setAgrandi] = useState(false);
  const racine = useRef<HTMLDivElement>(null);
  const conteneur = useRef<HTMLDivElement>(null);
  /* Ce que le cadre de Cal.com montre déjà (le créneau, ou « secours ») :
     rien n'est rechargé deux fois. */
  const charge = useRef<string | null>(null);
  const numero = useRef(0);

  const ouvrir = () => {
    setVue(compteCal ? "calendrier" : "secours");
    if (window.matchMedia("(min-width: 1025px)").matches) setAgrandi(true);
  };
  const choisir = useCallback((c: Creneau) => {
    setCreneau(c);
    setCalPret(false);
    setVue("formulaire");
  }, []);
  const secours = useCallback(() => {
    setCalPret(false);
    setVue("secours");
  }, []);
  const changer = () => {
    charge.current = null;
    setVue("calendrier");
    requestAnimationFrame(() => racine.current?.querySelector<HTMLElement>("[data-focus-retour]")?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    const el = conteneur.current;
    if ((vue !== "formulaire" && vue !== "secours") || !el || !lien) return;
    const cle = vue === "formulaire" ? (creneau?.debut ?? "") : "secours";
    if (charge.current !== cle) {
      charge.current = cle;
      numero.current += 1;
      const cal = agendaCal(`${ESPACE}${numero.current}`);
      cal("on", {
        action: "linkReady",
        callback: () => {
          setCalPret(true);
          el.querySelector("iframe")?.focus();
        },
      });
      /* Le créneau choisi : Cal.com ouvre directement son formulaire. */
      const choisi =
        vue === "formulaire" && creneau
          ? { date: creneau.jour, month: creneau.jour.slice(0, 7), slot: new Date(creneau.debut).toISOString() }
          : {};
      cal("inline", {
        elementOrSelector: el,
        calLink: lien,
        config: { layout: "month_view", theme: "dark", ...choisi, ...(projet ? { [CHAMP_CAL_PROJET]: projet } : {}) },
      });
      cal("ui", { theme: "dark", hideEventTypeDetails: true, layout: "month_view", cssVarsPerTheme: { dark: COULEURS } });
    }
    /* Filet : si Cal.com ne prévient pas, son cadre s'affiche quand même. */
    const filet = window.setTimeout(() => setCalPret(true), 10000);
    return () => window.clearTimeout(filet);
  }, [vue, creneau, lien, projet]);

  const fr = locale === "fr";
  const cal = vue === "formulaire" || vue === "secours";

  return (
    <div ref={racine} className={s.agenda} data-agrandi={agrandi ? "" : undefined}>
      <div className={s.carte}>
        <div className={s.bandeau}>
          <div className={s.bandeauGauche}>
            <span className={s.photos} aria-hidden="true">
              {PHOTOS.map((p) => (
                <span key={p.src} className={s.photo}>
                  <Image src={p.src} alt="" width={60} height={60} sizes="30px" style={{ objectPosition: p.position }} />
                </span>
              ))}
            </span>
            <span className={s.bandeauTitre}>{copy.bandeau}</span>
          </div>
          <span className={s.bandeauDroite}>
            <span className={s.visio}>{copy.visio}</span>
            {vue !== "ferme" ? (
              <button type="button" className={s.agrandir} onClick={() => setAgrandi((a) => !a)} aria-expanded={agrandi}>
                {agrandi ? copy.reduire : copy.agrandir}
              </button>
            ) : null}
          </span>
        </div>
        <div className={s.corps} data-ouvert={vue !== "ferme" ? "" : undefined}>
          {vue === "ferme" ? (
            <div className={s.ferme}>
              <p className={s.fermeTitre}>{copy.closedTitle}</p>
              <p className={s.fermeTexte}>{copy.closedText}</p>
              {projet ? (
                <p className={s.projet}>
                  {copy.projetLabel}
                  {fr ? " : « " : ": “"}
                  {projet}
                  {fr ? " »" : "”"}
                </p>
              ) : null}
              {lien ? (
                <button type="button" onClick={ouvrir} className={`btn btn--primary ${s.ouvrir}`}>
                  <span className="btn-lib">
                    {copy.openLabel}
                    <ArrowRight aria-hidden />
                  </span>
                </button>
              ) : null}
            </div>
          ) : null}
          {compteCal && (vue === "calendrier" || vue === "formulaire") ? (
            <CalendrierContact
              locale={locale}
              copy={copy}
              compte={compteCal.compte}
              evenement={compteCal.evenement}
              cache={vue !== "calendrier"}
              onChoisir={choisir}
              onErreur={secours}
            />
          ) : null}
          {cal ? (
            <div className={s.vueCal}>
              <div className={s.vueCalDispo}>
                {vue === "formulaire" && creneau ? (
                  <div className={s.choix}>
                    <div className={s.choixInfos}>
                      <p className={s.choixLabel}>{copy.votreCreneau}</p>
                      <p className={s.choixTexte}>
                        <span className={s.choixDate}>{creneau.date}</span>
                        <span className={s.choixA}> {copy.a} </span>
                        <span className={s.choixHeure}>{creneau.heure}</span>
                      </p>
                      <p className={s.choixFuseau}>
                        {copy.fuseau}
                        {fr ? " : " : ": "}
                        {creneau.fuseau}
                      </p>
                    </div>
                    <button type="button" className={s.changer} onClick={changer}>
                      {copy.changer}
                    </button>
                  </div>
                ) : null}
                <div className={s.calZone}>
                  {!calPret ? (
                    <p className={s.chargement} role="status">
                      {vue === "formulaire" ? copy.chargementFormulaire : copy.loading}
                    </p>
                  ) : null}
                  <div ref={conteneur} className={s.cal} data-pret={calPret ? "" : undefined} />
                </div>
              </div>
            </div>
          ) : null}
        </div>
        <div className={s.sousCarte}>
          <p className={s.note}>
            {copy.closedNote} <Link href={path(locale, ROUTES.privacy)}>{copy.closedNoteLink}</Link>
          </p>
          {url ? (
            <a href={url.toString()} target="_blank" rel="noopener" className={s.direct}>
              {copy.direct}
              <span className={s.fleche} aria-hidden="true">
                ↗
              </span>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
