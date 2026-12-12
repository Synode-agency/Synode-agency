"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent as PointerEventReact, type RefObject } from "react";
import { Share, UserPlus } from "lucide-react";
import { dePrenom, urlCarte, urlCarteAffichee, type Carte, type SlugCarte } from "@/lib/cartes";
import { rang, Toast } from "@/components/carte/outils";

/** Combien de temps reste affiché le petit message, en millisecondes. */
const DUREE_TOAST = 2200;

/**
 * LES DEUX BOUTONS DE LA CARTE (12/12/2026) : « Enregistrer le contact »,
 * qui ouvre la fiche `.vcf`, et « Partager la carte », qui ouvre la feuille
 * avec le QR code et le lien.
 */
export function ActionsCarte({ carte }: { carte: Carte }) {
  const [feuilleOuverte, setFeuilleOuverte] = useState(false);
  const [toast, setToast] = useState({ texte: "", visible: false });
  const minuterie = useRef(0);
  const boutonPartager = useRef<HTMLButtonElement>(null);

  const annoncer = useCallback((texte: string) => {
    window.clearTimeout(minuterie.current);
    setToast({ texte, visible: true });
    minuterie.current = window.setTimeout(() => setToast((t) => ({ ...t, visible: false })), DUREE_TOAST);
  }, []);

  useEffect(() => () => window.clearTimeout(minuterie.current), []);

  return (
    <>
      <div className="cv-boutons">
        <a
          className="cv-bouton cv-bouton-principal cv-apparait"
          style={rang(5)}
          href={`/${carte.slug}/contact.vcf`}
          onClick={() => annoncer("Contact prêt à être enregistré")}
        >
          <UserPlus aria-hidden="true" strokeWidth={1.8} />
          Enregistrer le contact
        </a>
        <button
          ref={boutonPartager}
          type="button"
          className="cv-bouton cv-bouton-secondaire cv-apparait"
          style={rang(6)}
          aria-haspopup="dialog"
          onClick={() => setFeuilleOuverte(true)}
        >
          <Share aria-hidden="true" strokeWidth={1.8} />
          Partager la carte
        </button>
      </div>

      <FeuillePartage
        carte={carte}
        ouverte={feuilleOuverte}
        onFermee={() => setFeuilleOuverte(false)}
        declencheur={boutonPartager}
        annoncer={annoncer}
        toast={{ texte: toast.texte, visible: toast.visible && feuilleOuverte }}
      />
      <Toast texte={toast.texte} visible={toast.visible && !feuilleOuverte} />
    </>
  );
}

/**
 * LA FEUILLE « PARTAGER LA CARTE » : elle monte du bas sur un téléphone,
 * s'affiche au centre sur un ordinateur.
 *
 * C'est un `<dialog>` ouvert avec `showModal()` : le navigateur garde le
 * focus dedans, rend le reste de la page inerte et le rend au bouton à la
 * fermeture. Elle se ferme par « Fermer », un tap sur le voile, Échap ou un
 * glissement vers le bas ; la page ne défile pas pendant qu'elle est
 * ouverte.
 */
function FeuillePartage({
  carte,
  ouverte,
  onFermee,
  declencheur,
  annoncer,
  toast,
}: {
  carte: Carte;
  ouverte: boolean;
  onFermee: () => void;
  declencheur: RefObject<HTMLButtonElement | null>;
  annoncer: (texte: string) => void;
  toast: { texte: string; visible: boolean };
}) {
  const dialogue = useRef<HTMLDialogElement>(null);
  const feuille = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const enFermeture = useRef(false);
  const glisse = useRef<{ y: number; t: number; id: number; dy: number } | null>(null);

  const slug = carte.slug as SlugCarte;
  const url = urlCarte(slug);

  /* L'ouverture : la feuille entre dans la couche du dessus, puis monte à
     l'image suivante (sa transition part de sa position cachée). */
  useEffect(() => {
    const d = dialogue.current;
    if (!d || !ouverte) return;
    if (!d.open) d.showModal();
    const html = document.documentElement;
    const avant = { html: html.style.overflow, body: document.body.style.overflow };
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const image = requestAnimationFrame(() => setVisible(true));
    return () => {
      cancelAnimationFrame(image);
      html.style.overflow = avant.html;
      document.body.style.overflow = avant.body;
    };
  }, [ouverte]);

  /* La fermeture : la feuille redescend, PUIS le dialogue se ferme. */
  const fermer = useCallback(() => {
    if (enFermeture.current) return;
    enFermeture.current = true;
    if (feuille.current) feuille.current.style.transform = "";
    setVisible(false);
    const duree = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 200 : 420;
    window.setTimeout(() => {
      dialogue.current?.close();
      enFermeture.current = false;
      onFermee();
      declencheur.current?.focus();
    }, duree);
  }, [onFermee, declencheur]);

  /* Le glissement vers le bas, au doigt, sur la feuille du téléphone. */
  const debutGlisse = (e: PointerEventReact<HTMLDivElement>) => {
    if (e.pointerType === "mouse" || !window.matchMedia("(max-width: 899px)").matches) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    glisse.current = { y: e.clientY, t: e.timeStamp, id: e.pointerId, dy: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* Pointeur déjà relâché : le glissement se suit sans capture. */
    }
    e.currentTarget.dataset.glisse = "true";
  };
  const pendantGlisse = (e: PointerEventReact<HTMLDivElement>) => {
    const g = glisse.current;
    if (!g || g.id !== e.pointerId) return;
    g.dy = Math.max(0, e.clientY - g.y);
    e.currentTarget.style.transform = `translateY(${g.dy}px)`;
  };
  const finGlisse = (e: PointerEventReact<HTMLDivElement>) => {
    const g = glisse.current;
    if (!g || g.id !== e.pointerId) return;
    glisse.current = null;
    delete e.currentTarget.dataset.glisse;
    const vitesse = g.dy / Math.max(1, e.timeStamp - g.t);
    if (g.dy > 100 || (g.dy > 20 && vitesse > 0.6)) fermer();
    else e.currentTarget.style.transform = "";
  };

  async function copier() {
    try {
      await navigator.clipboard.writeText(url);
      annoncer("Lien copié");
    } catch {
      /* Sans accès au presse-papiers (ancien navigateur, page non sûre) :
         l'ancienne méthode, par un champ invisible. */
      const champ = document.createElement("textarea");
      champ.value = url;
      champ.setAttribute("readonly", "");
      champ.style.position = "fixed";
      champ.style.opacity = "0";
      (dialogue.current ?? document.body).appendChild(champ);
      champ.select();
      const reussi = document.execCommand("copy");
      champ.remove();
      annoncer(reussi ? "Lien copié" : "Copie impossible : appuyez longuement sur le lien");
    }
  }

  async function envoyer() {
    const donnees = {
      title: `Carte de visite – ${carte.prenom} ${carte.nom} · Synode`,
      text: `Voici la carte de visite ${dePrenom(carte.prenom)} (Synode Agency)`,
      url,
    };
    if (typeof navigator.share === "function" && (!navigator.canShare || navigator.canShare(donnees))) {
      try {
        await navigator.share(donnees);
      } catch (erreur) {
        /* Partage annulé par la personne : rien à faire. */
        if ((erreur as DOMException)?.name !== "AbortError") await copier();
      }
      return;
    }
    /* Pas de partage natif (la plupart des ordinateurs) : le lien est copié. */
    await copier();
  }

  return (
    <dialog
      ref={dialogue}
      className="cv-dialogue"
      data-visible={visible}
      aria-modal="true"
      aria-labelledby="cv-feuille-titre"
      aria-describedby="cv-feuille-sous-titre"
      onCancel={(e) => {
        e.preventDefault();
        fermer();
      }}
      onClose={() => {
        if (ouverte && !enFermeture.current) onFermee();
      }}
    >
      <div className="cv-voile" onClick={fermer} />
      <div
        ref={feuille}
        className="cv-feuille"
        onPointerDown={debutGlisse}
        onPointerMove={pendantGlisse}
        onPointerUp={finGlisse}
        onPointerCancel={finGlisse}
      >
        <div className="cv-poignee" aria-hidden="true" />
        <h2 id="cv-feuille-titre" className="cv-feuille-titre">
          Partager la carte {dePrenom(carte.prenom)}
        </h2>
        <p id="cv-feuille-sous-titre" className="cv-feuille-sous-titre">
          Faites scanner ce QR code, ou envoyez le lien.
        </p>
        <div className="cv-qr">
          <Image
            src={`/cartes/qr/qr-${slug}.svg`}
            alt={`QR code vers ${urlCarteAffichee(slug)}`}
            width={180}
            height={180}
            unoptimized
          />
        </div>
        <p className="cv-feuille-url">{urlCarteAffichee(slug)}</p>
        <div className="cv-feuille-boutons">
          <button type="button" className="cv-bouton cv-feuille-bouton cv-feuille-copier" onClick={copier}>
            Copier le lien
          </button>
          <button type="button" className="cv-bouton cv-feuille-bouton cv-feuille-envoyer" onClick={envoyer}>
            Envoyer…
          </button>
        </div>
        <button type="button" className="cv-feuille-fermer" onClick={fermer}>
          Fermer
        </button>
      </div>
      <Toast texte={toast.texte} visible={toast.visible} />
    </dialog>
  );
}
