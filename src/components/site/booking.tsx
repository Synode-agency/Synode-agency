"use client";

import { CalendarPreview } from "./calendar-preview";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, CalendarClock } from "lucide-react";
import { path, ROUTES, type Locale } from "@/lib/routes";
import type { BookingCopy } from "@/content";
import { CHAMP_CAL_PROJET, lireProjet } from "@/lib/projet";

/* La phrase du projet, écrite dans l'appel final de l'accueil : lue dans le
   navigateur, sans état ni effet (rien côté serveur). */
const suivreRien = () => () => {};
const rienCoteServeur = () => null;

/**
 * LE RENDEZ-VOUS CAL.COM DANS LA LANGUE DE LA PAGE (30/11/2026, demande
 * d'Antonino). Cal.com affiche son formulaire dans la langue du NAVIGATEUR
 * du visiteur, et aucun paramètre d'adresse ne la change (vérifié : `lng`,
 * `locale`, `lang`). Il y a donc deux rendez-vous Cal.com, chacun réglé sur
 * une langue fixe (« Interface language ») : « Rendez-vous de 30 min » en
 * français (`NEXT_PUBLIC_CAL_LINK`) et « 30-minute call » en anglais
 * (`NEXT_PUBLIC_CAL_LINK_EN`), sur le même agenda. Sans le second, la page
 * anglaise reprend le premier.
 */
export function lienCal(locale: Locale) {
  const fr = process.env.NEXT_PUBLIC_CAL_LINK;
  return locale === "en" ? process.env.NEXT_PUBLIC_CAL_LINK_EN || fr : fr;
}

/** Accept a Cal.com event path or a full public booking URL. (Aussi utilisé
    par l'agenda de la page Contact, `contact/agenda-contact.tsx`.) */
export function bookingUrl(value: string | undefined) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.startsWith("https://") ? value : `https://cal.com/${value.replace(/^\/+/, "")}`);
    if (url.protocol !== "https:" || !["cal.com", "app.cal.com", "cal.eu", "app.cal.eu"].includes(url.hostname)) return null;
    if (url.pathname === "/") return null;
    return url;
  } catch {
    return null;
  }
}

/**
 * LA RÉSERVATION.
 *
 * Sans `NEXT_PUBLIC_CAL_LINK`, c'est l'aperçu explicitement fictif
 * (`CalendarPreview`). Avec, c'est l'agenda Cal.com, intégré dans la page.
 *
 * ⚠ CAL.COM N'EST CHARGÉ QU'AU CLIC, PARTOUT. La variante « carte » s'ouvrait
 * d'office, et c'est elle qui sert aux quatre emplacements du site (accueil,
 * Solutions, Cas d'usage, Contact) : dès Cal.com branché, son agenda — et
 * ses cookies — se seraient chargés au simple défilement, sans que le
 * visiteur l'ait demandé. Ça aurait rendu fausse la page Confidentialité et
 * obligatoire un bandeau de cookies. Fermée, la carte dit QUI fournit
 * l'agenda : le clic devient un choix éclairé, et le site reste sans
 * bandeau. Corrigé le jour du branchement, comme convenu avec Antonino.
 *
 * Fermée, la carte a la hauteur de l'agenda : il prend sa place au clic sans
 * pousser la page. Sur ordinateur, depuis le 20/11/2026 (fin de
 * `studio.css`), les quatre calendriers du site (Contact, accueil,
 * Solutions, Cas d'usage) ont une hauteur fixe de 500px, fermés comme
 * ouverts, et l'agenda défile à l'intérieur.
 */
export function Booking({ locale, copy, variant = "default" }: { locale: Locale; copy: BookingCopy; variant?: "default" | "card" }) {
  const b = copy;
  const fr = locale === "fr";
  const url = bookingUrl(lienCal(locale));
  const [open, setOpen] = useState(false);
  /* LA PHRASE DU PROJET (26/11/2026) : rappelée sur la carte, puis donnée à
     Cal.com, qui pré-remplit « Notes supplémentaires » (`CHAMP_CAL_PROJET`) ;
     le visiteur peut la corriger avant de confirmer. */
  const projet = useSyncExternalStore(suivreRien, lireProjet, rienCoteServeur);
  if (url && projet) url.searchParams.set(CHAMP_CAL_PROJET, projet);
  /* À l'ouverture, le bouton cliqué disparaît : le focus passe au calendrier
     au lieu de retomber au début de la page (23/11/2026). */
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (open) frame.current?.focus();
  }, [open]);

  if (!url && variant === "default") {
    return <CalendarPreview locale={locale} />;
  }

  if (!url && variant === "card") {
    return <CalendarPreview locale={locale} variant="cta" />;
  }

  /* ⚠ LA PAGE DE RÉSERVATION NORMALE, ET NON SA VARIANTE `/embed`.
     La variante `/embed` reste masquée (page blanche) tant que le script
     officiel de Cal.com, `embed.js`, ne lui a pas envoyé de signal depuis
     notre page. Chargée seule dans un cadre, elle ne s'affichait jamais :
     vérifié au navigateur le 11/11/2026, côte à côte avec la page normale,
     qui s'affiche entière. */
  const embedUrl = url ? new URL(url) : null;
  if (embedUrl) {
    embedUrl.pathname = embedUrl.pathname.replace(/\/$/, "").replace(/\/embed$/, "");
    embedUrl.searchParams.delete("embed");
    embedUrl.searchParams.set("layout", "month_view");
    embedUrl.searchParams.set("theme", "light");
  }

  return (
    <div className={variant === "card" ? "booking booking--card" : "booking"}>
      {open && embedUrl ? (
        <iframe ref={frame} src={embedUrl.toString()} title={b.title} className="booking-frame" />
      ) : (
        <div className="booking-closed">
          <span className="booking-closed-icon" aria-hidden><CalendarClock /></span>
          <p className="booking-closed-title">{b.closedTitle}</p>
          <p className="booking-closed-text">{b.closedText}</p>
          {projet ? (
            <p className="booking-projet">
              {b.projetLabel}
              {fr ? " : « " : ": “"}
              {projet}
              {fr ? " »" : "”"}
            </p>
          ) : null}
          <button type="button" onClick={() => setOpen(true)} className="btn btn--primary"><span className="btn-lib">{b.openLabel}</span></button>
          <p className="booking-closed-note">
            {b.closedNote}{" "}
            <Link href={path(locale, ROUTES.privacy)}>{b.closedNoteLink}</Link>
          </p>
        </div>
      )}
      {url && (open || variant === "default") && <a href={url.toString()} target="_blank" rel="noreferrer" className="go booking-direct">{fr ? "Ouvrir sur Cal.com" : "Open on Cal.com"}<ArrowUpRight aria-hidden /></a>}
    </div>
  );
}
