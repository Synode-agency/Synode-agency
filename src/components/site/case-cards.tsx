import type { ReactNode } from "react";
import Link from "next/link";
import { NexusShowcase } from "@/components/site/realisations/nexus-showcase";
import { CooryVisuel } from "@/components/site/realisations/coory-visuel";
import { CASES, ROUTES, findEtude, path, type CaseCard, type Locale } from "@/content";
import styles from "./case-cards.module.css";

/* Le visuel de chaque réalisation : ses vrais écrans, animés, avec des
   données d'exemple. Une réalisation sans visuel garde une carte sans
   image plutôt qu'une image inventée.
   LES MÊMES ILLUSTRATIONS QUE LA PAGE RÉALISATIONS (30/11/2026, demande
   d'Antonino) : Nexus (`NexusShowcase`, l'ordinateur et le téléphone
   ensemble, toujours en disposition ordinateur) sur son fond clair, Coory
   (`CooryVisuel`) sur le bleu nuit, avec le même nom lu par les lecteurs
   d'écran que dans les cartes de `/realisations`.
   D'ABORD UNE IMAGE FIXE (`apercu`, 05/12/2026, audit SEO) : l'animation
   ne se monte qu'au premier geste du visiteur (voir `apercu-visuel.tsx`). */
function visualFor({ slug, name }: CaseCard, locale: Locale): { node: ReactNode; fond: "clair" | "nuit" } | null {
  const etude = findEtude(locale, slug);
  const label = etude?.hero.illustration ?? name;
  const apercu = etude?.hero.apercu;
  if (slug === "nexus") return { node: <NexusShowcase label={label} disposition="ordinateur" apercu={apercu} />, fond: "clair" };
  if (slug === "coory") return { node: <CooryVisuel label={label} className={styles.inerte} apercu={apercu} />, fond: "nuit" };
  return null;
}
const FOND = { clair: styles.fondClair, nuit: styles.fondNuit };

/**
 * LES RÉALISATIONS DE L'ACCUEIL (25/11/2026, demande d'Antonino), à la
 * place des cartes : le visuel de chaque produit à gauche, l'un sous
 * l'autre, et à droite son nom (en capitales très espacées) et sa phrase.
 * Ni pastille d'état, ni mention, ni « Découvrir le projet » : le nom et
 * le visuel mènent à la fiche. (Les anciennes cartes, `CaseCards`, sont
 * supprimées depuis le 30/11/2026 : plus aucune page ne s'en servait.)
 */
export function CaseShowcase({ locale }: { locale: Locale }) {
  return (
    /* Au défilement, chaque projet arrive de son côté : celui de gauche par
       la gauche, celui de droite par la droite (`data-rv-groupe`, voir
       `scroll-reveal.tsx`). */
    <div className={styles.showcase} data-rv-groupe="">
      {CASES[locale].map((item: CaseCard) => {
        const href = `${path(locale, ROUTES.work)}/${item.slug}`;
        const visual = visualFor(item, locale);
        const id = `vitrine-${item.slug}`;
        return (
          <article key={item.slug} className={styles.showRow} aria-labelledby={id}>
            {visual && (
              <div className={`${styles.showVisual} ${FOND[visual.fond]}`}>
                {visual.node}
                <Link className={styles.visualLink} href={href} tabIndex={-1} aria-hidden="true" />
              </div>
            )}
            <div className={styles.showText}>
              <h3 id={id} className={styles.showName}>
                <Link href={href}>{item.name}</Link>
              </h3>
              <p className={styles.showSummary}>{item.summary}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
