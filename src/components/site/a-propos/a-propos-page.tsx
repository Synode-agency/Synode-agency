import Image from "next/image";
import Link from "next/link";
import { Band, Shell } from "@/components/site/shell";
import { AppelProjet } from "@/components/site/appel-projet";
import { SectionNuit } from "@/components/site/section-nuit";
import { TitreAnime } from "@/components/site/titre-anime";
import { ProofStrip } from "@/components/site/home-sections";
import { TemoignagesBand } from "@/components/site/temoignages-band";
import { TexteRevele } from "@/components/site/service-detail/texte-revele";
import { accentue } from "@/components/site/service-detail/accentue";
import { ROUTES, getContent, homePath, path, servicePageHref, type Locale, type PageAPropos } from "@/content";
import { organizationAlternateName, organizationName, sameAsField } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";
import { sansVeuve } from "@/lib/sans-veuve";
import { PrincipesActifs } from "./principes-actifs";
import r from "../realisations/realisations.module.css";
import s from "./a-propos.module.css";

/**
 * LA PAGE À PROPOS (29/11/2026, fiche « Page À propos de Synode »
 * d'Antonino, maquette `maquette-a-propos.dc.html`), sur le design system
 * des pages Réalisations (`realisations.module.css` : le hero, les jetons
 * des sections, les titres) :
 *
 * 1. LE HERO, de la hauteur de l'écran, son halo propre (une lumière qui
 *    monte du bas, au milieu, une lueur discrète en haut à gauche) : le
 *    titre sur deux lignes et la phrase, alignés à gauche (sans bouton
 *    depuis le 29/11/2026).
 * 2. NOTRE HISTOIRE, qui s'éclaire mot par mot au défilement.
 * 3. LES FONDATEURS, chacun avec sa photo, le second un peu plus bas.
 * 4. CE QUI GUIDE CHAQUE PROJET : le titre reste à l'écran, les quatre
 *    principes défilent à droite, celui qu'on lit est net.
 * 5. QUATRE MÉTIERS : l'en-tête au mot tournant, une ligne par service, qui
 *    mène à sa page.
 * 6. LE BLEU NUIT DE FIN DE PAGE, comme sur l'accueil : l'engagement, qui
 *    s'éclaire mot par mot, les logos des clients (le bandeau du hero de
 *    l'accueil), leurs témoignages (la section de l'accueil), puis l'appel
 *    final.
 *
 * Tous les textes viennent de `src/content/{fr,en}/a-propos.ts`.
 */
export function AProposPage({ locale, page }: { locale: Locale; page: PageAPropos }) {
  const { home } = getContent(locale);
  const url = `${siteUrl}${path(locale, ROUTES.about)}`;
  const fr = locale === "fr";

  /* LES DONNÉES STRUCTURÉES : la page (`AboutPage`) et l'agence
     (`Organization`, la même que celle de l'accueil), avec sa date de
     création, ses deux fondateurs et sa ville. */
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#page`,
        url,
        name: page.meta.title,
        description: page.meta.description,
        inLanguage: fr ? "fr-BE" : "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: organizationName,
        alternateName: organizationAlternateName,
        url: `${siteUrl}${homePath(locale)}`,
        logo: `${siteUrl}/logo/synode.png`,
        foundingDate: "2026",
        founder: page.fondateurs.personnes.map((p) => ({
          "@type": "Person",
          name: `${p.prenom} ${p.nom}`,
          jobTitle: p.role,
          image: `${siteUrl}${p.photo.src}`,
        })),
        address: { "@type": "PostalAddress", addressLocality: fr ? "Bruxelles" : "Brussels", addressCountry: "BE" },
        ...sameAsField,
      },
    ],
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />

      {/* 1. LE HERO. */}
      <section id="top" className={`${r.hero} ${s.hero}`}>
        <div className="col">
          <h1 className={`${r.titre} ${s.titre}`}>
            {page.hero.lignes.map((ligne, i) => (
              <span key={ligne} className={i === 1 ? `${r.ln} ${r.ln2}` : r.ln}>
                <span>{accentue(ligne, r.titreAccent)}</span>
                {i === 0 ? " " : null}
              </span>
            ))}
          </h1>
          {/* (Sans le bouton « Réserver un appel de 30 min », retiré le
              29/11/2026 à la demande d'Antonino : l'appel final y mène.) */}
          <p className={`${r.lead} ${r.entree} ${s.lead}`}>{sansVeuve(page.hero.texte)}</p>
        </div>
      </section>

      {/* 2. NOTRE HISTOIRE. */}
      <Band id="histoire" className={`svp-clair ${r.zone} ${s.mHistoire}`}>
        <div className={r.grille}>
          <div className={s.histoireGauche} data-rv-bloc="left">
            <p className={s.etiquette}>{page.histoire.etiquette}</p>
            <p className={s.date}>
              {page.histoire.date[0]}
              <br />
              {page.histoire.date[1]}
            </p>
          </div>
          <div className={s.histoireTexte} data-rv-fixe="">
            <TexteRevele texte={page.histoire.texte} taille="m" className={s.texteHistoire} />
          </div>
        </div>
      </Band>

      {/* 3. LES FONDATEURS. */}
      <Band id="fondateurs" className={`svp-clair ${r.zone} ${s.mFondateurs}`}>
        <div className={s.enteteDeux}>
          <div data-rv-bloc="bottom" data-rv-vue="">
            <h2 className={`${r.h2} ${s.titreFondateurs}`}>{accentue(page.fondateurs.titre, r.accent)}</h2>
          </div>
          <p className={s.phraseDroite} data-rv-bloc="bottom">
            {sansVeuve(page.fondateurs.phrase)}
          </p>
        </div>
        <div className={`${r.grille} ${s.fondateurs}`}>
          {page.fondateurs.personnes.map((p, i) => (
            <article key={p.prenom} className={i === 0 ? s.fondateur : `${s.fondateur} ${s.fondateur2}`} data-rv-bloc={i === 0 ? "left" : "right"}>
              <div className={s.photo}>
                <Image
                  src={p.photo.src}
                  alt={p.alt}
                  width={p.photo.largeur}
                  height={p.photo.hauteur}
                  sizes="(max-width: 640px) 92vw, 460px"
                  style={{ objectPosition: p.photo.position }}
                />
              </div>
              <h3 className={s.nom}>
                {p.prenom} <em className={r.accent}>{p.nom}</em>
              </h3>
              <p className={s.role}>{p.role}</p>
              <p className={s.bio}>{sansVeuve(p.texte)}</p>
            </article>
          ))}
        </div>
      </Band>

      {/* 4. CE QUI GUIDE CHAQUE PROJET. */}
      <Band id="principes" className={`svp-clair ${r.zone} ${s.mPrincipes}`}>
        <div className={`${r.grille} ${s.principesGrille}`}>
          <div className={s.principesGauche}>
            <div data-rv-bloc="bottom" data-rv-vue="">
              <h2 className={r.h2}>
                {page.principes.titre[0]}
                <br />
                {accentue(page.principes.titre[1], r.accent)}
              </h2>
            </div>
            <p className={s.principesTexte} data-rv-bloc="bottom">
              {sansVeuve(page.principes.texte)}
            </p>
          </div>
          <PrincipesActifs items={page.principes.items.map((p) => ({ ...p, texte: sansVeuve(p.texte) }))} />
        </div>
      </Band>

      {/* 5. QUATRE MÉTIERS. */}
      <Band id="metiers" className={`svp-clair ${r.zone} ${s.mMetiers}`}>
        <div className={r.enteteListe} data-rv-bloc="bottom" data-rv-vue="">
          <TitreAnime {...page.metiers.titre} />
          <p className={r.etiquetteDroite}>{page.metiers.etiquette}</p>
        </div>
        <ul className={s.metiers} data-rv-groupe="left" data-rv-pas="70">
          {page.metiers.items.map((m) => (
            <li key={m.service}>
              <Link href={servicePageHref(locale, m.service)} className={s.metier}>
                <h3 className={s.metierTitre}>{m.titre}</h3>
                <p className={s.metierTexte}>{sansVeuve(m.texte)}</p>
                <span className={s.metierLien}>
                  {page.metiers.lien}{" "}
                  <span className={r.fleche} aria-hidden="true">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      {/* 6. LE BLEU NUIT DE FIN DE PAGE : l'engagement pose le bleu nuit
          (`SectionNuit`) ; les métiers au-dessus, les logos, les témoignages
          et l'appel final basculent avec lui. */}
      <Band id="engagement" className={`svp-clair ${r.zone} ${s.mEngagement}`}>
        <SectionNuit aussi="#metiers, #confiance, #temoignages, #appel" />
        <div className={s.engagement} data-rv-fixe="">
          <TexteRevele texte={page.engagement} taille="l" />
        </div>
      </Band>
      {/* Les logos : le bandeau du hero de l'accueil, d'un bord à l'autre de
          l'écran, à la même taille (`--logo-echelle`, 0,7). */}
      <Band id="confiance" className={`svp-clair ${r.zone} ${s.mConfiance}`} bodyClassName={s.confianceCol}>
        <div className="col">
          <p className={s.confiance} data-rv-bloc="bottom">
            {page.confiance}
          </p>
        </div>
        <div className={s.logos} role="region" aria-label={page.confiance} data-rv-fixe="">
          <ProofStrip proof={home.proof} />
        </div>
      </Band>
      <TemoignagesBand locale={locale} />
      <AppelProjet locale={locale} appel={{ ...home.appel, ...page.appel }} className={r.appel} />
    </Shell>
  );
}
