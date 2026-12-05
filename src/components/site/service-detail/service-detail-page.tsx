import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Band, Shell } from "@/components/site/shell";
import { Lede } from "@/components/site/lede";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { AppelProjet } from "@/components/site/appel-projet";
import { SectionNuit } from "@/components/site/section-nuit";
import { TitreAnime } from "@/components/site/titre-anime";
import { FondVoile } from "@/components/site/fond-voile";
import { ImageDeFond } from "@/components/site/image-de-fond";
import { ROUTES, getContent, homePath, path, servicePageRoute, type Locale, type SectionService, type ServicePageContent } from "@/content";
import { ctaLabel } from "@/content/cta";
import { bookingHref } from "@/lib/routes";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";
import { sansVeuve } from "@/lib/sans-veuve";
import { accentue } from "./accentue";
import { ConseilRevele, TexteRevele, Traits } from "./texte-revele";
import { OngletsCas } from "./onglets-cas";
import { ControleIa } from "./controle-ia";
import { FluxBlocs } from "./flux-blocs";
import s from "./service-detail.module.css";

/* Une classe par page : son voile du bleu nuit de fin de page
   (`public/fonds/voile-nuit-*.svg`). Le hero a le sien, en calques
   (`FondVoile`). */
const FONDS = { software: s.heroLogiciel, ai: s.heroIa, connect: s.heroIntegration, web: s.heroWeb } as const;

/* LES MARGES DES SECTIONS SUR BLANC (haut et bas, mesurées sur 1440px
   dans la fiche), une classe par type (`service-detail.module.css`) : la
   liste ouvre la page, les suivantes s'y enchaînent. */
const MARGES: Partial<Record<SectionService["type"], string>> = {
  liste: s.mListe,
  conseil: s.mConseil,
  revele: s.mRevele,
  onglets: s.mOnglets,
  controle: s.mControle,
  peppol: s.mPeppol,
  flux: s.mFlux,
  changement: s.mChangement,
};

/** Un titre de section, ses mots entre astérisques en couleur. */
function Titre({ texte, className }: { texte: string; className?: string }) {
  return <h2 className={className ? `${s.h2} ${className}` : s.h2}>{accentue(texte, s.accent)}</h2>;
}

type Exemples = NonNullable<Extract<SectionService, { type: "liste" }>["exemples"]>;

/** LES EXEMPLES SOUS LA LISTE (04/12/2026, audit SEO, choix « A »
 *  d'Antonino) : un petit titre et, à sa droite, le lien vers toutes les
 *  réalisations ; puis une ligne par exemple, dans la grille de la liste
 *  (le nom et sa catégorie, la phrase, le lien), avec le même fond gris au
 *  survol. Toute la ligne mène à l'étude de cas (ou aux sites clients de la
 *  page Réalisations), mais le texte du lien reste celui du lien seul
 *  (« Voir l'étude de cas Coory ») : c'est lui que Google lit. Sur
 *  téléphone, le lien vers toutes les réalisations passe sous les lignes. */
function ListeExemples({ exemples, locale }: { exemples: Exemples; locale: Locale }) {
  return (
    <div className={s.exemples}>
      <h3 className={s.exemplesTitre}>{exemples.titre}</h3>
      <ul className={s.liste} data-rv-groupe="left" data-rv-pas="70">
        {exemples.items.map((e) => (
          <li key={e.nom} className={`${s.ligne} ${s.exemple}`}>
            <p className={s.ligneTitre}>
              {e.nom}
              <span className={s.exempleCategorie}>{e.categorie}</span>
            </p>
            <p className={s.ligneTexte}>{e.texte}</p>
            <p className={s.lignePour}>
              <Link className={s.exempleLien} href={path(locale, e.cible === "sites" ? `${ROUTES.work}#sites` : `${ROUTES.work}/${e.cible}`)}>
                {e.lien}
                <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
              </Link>
            </p>
          </li>
        ))}
      </ul>
      <Link className={s.exemplesTout} href={path(locale, ROUTES.work)}>
        {exemples.tout}
        <ArrowRight aria-hidden="true" size={15} strokeWidth={2} />
      </Link>
    </div>
  );
}

/** Le contenu d'une section, selon son type. */
function Contenu({ section, locale }: { section: SectionService; locale: Locale }): ReactNode {
  switch (section.type) {
    /* LA LISTE (2e section des quatre pages) : l'en-tête animé de l'accueil,
       puis une ligne par élément, qui glisse depuis la gauche. */
    case "liste":
      return (
        <>
          <div className={s.entete} data-rv-bloc="bottom" data-rv-vue="">
            <TitreAnime {...section.titre} />
            <p className={s.etiquette}>{section.etiquette}</p>
          </div>
          <ul className={s.liste} data-rv-groupe="left" data-rv-pas="70">
            {section.lignes.map((l) => (
              <li key={l.titre} className={s.ligne}>
                <h3 className={s.ligneTitre}>{l.titre}</h3>
                <p className={s.ligneTexte}>{l.texte}</p>
                <p className={s.lignePour}>
                  <span>{l.pour[0]}</span> {l.pour[1]}
                </p>
              </li>
            ))}
          </ul>
          {section.note ? <p className={s.listeNote}>{section.note}</p> : null}
          {section.exemples ? <ListeExemples exemples={section.exemples} locale={locale} /> : null}
        </>
      );

    case "conseil":
      return <ConseilRevele texte={section.texte} etiquette={section.etiquette} conseils={section.conseils} />;

    case "revele":
      return (
        <div className={section.centre ? `${s.reveleBloc} ${s.reveleCentre}` : s.reveleBloc} data-rv-fixe="">
          {section.centre ? null : <Traits />}
          <TexteRevele texte={section.texte} taille={section.taille} />
        </div>
      );

    case "compris":
      return (
        <>
          <div data-rv-bloc="bottom" data-rv-vue="">
            <Titre texte={section.titre} className={s.comprisTitre} />
          </div>
          <ul className={s.compris} data-rv-groupe="bottom" data-rv-pas="80">
            {section.items.map((it) => (
              <li key={it.titre} className={s.comprisItem}>
                <h3 className={s.petitTitre}>{it.titre}</h3>
                <p className={s.petitTexte}>{it.texte}</p>
              </li>
            ))}
          </ul>
          {section.apres ? (
            <div className={s.comprisApres} data-rv-fixe="">
              <TexteRevele texte={section.apres} taille="l" />
            </div>
          ) : null}
        </>
      );

    /* LES ÉTAPES : côte à côte, un filet au-dessus de chacune, une petite
       flèche entre deux ; ni numéro, ni point. */
    case "etapes":
      return (
        <>
          <div className={s.enteteDeux} data-rv-bloc="bottom" data-rv-vue="">
            <Titre texte={section.titre} className={s.etapesTitre} />
            <p className={s.phraseDroite}>{sansVeuve(section.phrase)}</p>
          </div>
          <ol
            className={s.etapes}
            style={{ "--n": section.etapes.length } as CSSProperties}
            data-rv-groupe="left"
            data-rv-pas="90"
          >
            {section.etapes.map((e, i) => (
              <li key={e.titre} className={s.etape}>
                <h3 className={s.etapeTitre}>{e.titre}</h3>
                <p className={s.etapeTexte}>{e.texte}</p>
                {i < section.etapes.length - 1 ? (
                  <span className={s.etapeFleche} aria-hidden="true">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          {section.note ? <p className={s.etapesNote}>{section.note}</p> : null}
        </>
      );

    case "onglets":
      return (
        <>
          <div className={s.enteteSimple} data-rv-bloc="bottom" data-rv-vue="">
            <TitreAnime {...section.titre} />
            <p className={s.ongletsTexte}>{sansVeuve(section.texte)}</p>
          </div>
          <div className={s.ongletsBloc} data-rv-bloc="bottom" data-rv-vue="">
            <OngletsCas libelle={section.libelle} etiquettes={section.etiquettes} cas={section.cas} />
          </div>
        </>
      );

    case "controle":
      return (
        <>
          <div className={s.enteteGrille} data-rv-bloc="bottom" data-rv-vue="">
            <Titre texte={section.titre} className={s.enteteGrilleTitre} />
            <p className={`${s.phraseDroite} ${s.enteteGrillePhrase}`}>{sansVeuve(section.phrase)}</p>
          </div>
          <div className={s.controleBloc} data-rv-bloc="bottom" data-rv-vue="">
            <ControleIa libelle={section.libelle} options={section.options} depart={section.depart} />
          </div>
        </>
      );

    case "refus":
      return (
        <div className={s.refus}>
          <div className={s.refusGauche} data-rv-bloc="left">
            <Titre texte={section.titre} />
            <p className={s.refusTexte}>{sansVeuve(section.texte)}</p>
          </div>
          <ul className={s.refusLignes} data-rv-groupe="left">
            {section.lignes.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      );

    case "peppol":
      return (
        <div className={s.peppol} data-rv-bloc="bottom" data-rv-vue="">
          <div className={s.peppolGauche}>
            <p className={s.surtitre}>{section.surtitre}</p>
            <Titre texte={section.titre} />
            <p className={s.peppolTexte}>{sansVeuve(section.texte)}</p>
          </div>
          <div className={s.peppolDroite}>
            <p className={s.petiteEtiquette}>{section.etiquette}</p>
            <ul className={s.lignesFilets}>
              {section.lignes.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "flux":
      return null;

    /* LES OUTILS : deux rangées de pastilles qui défilent sans fin, en sens
       contraires. Chaque rangée est écrite deux fois (la seconde, cachée
       aux lecteurs d'écran) pour que la boucle ne se voie pas. */
    case "outils":
      return (
        <>
          <div className={s.entete} data-rv-bloc="bottom" data-rv-vue="">
            <TitreAnime {...section.titre} />
          </div>
          <div className={s.defile} role="group" aria-label={section.libelle} data-rv-bloc="bottom">
            {section.rangees.map((rangee, i) => (
              <div key={i} className={s.defileRangee} data-sens={i === 0 ? "gauche" : "droite"}>
                {[0, 1].map((copie) => (
                  <ul key={copie} className={s.defilePiste} aria-hidden={copie === 1 ? true : undefined}>
                    {rangee.map((outil) => (
                      <li key={outil} className={s.pastille}>
                        {outil}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
          </div>
        </>
      );

    case "changement":
      return (
        <>
          <div className={s.entete} data-rv-bloc="bottom" data-rv-vue="">
            <TitreAnime {...section.titre} />
          </div>
          <ul className={s.cases} data-rv-groupe="bottom" data-rv-pas="100">
            {section.cases.map((c) => (
              <li key={c.titre} className={s.case}>
                <h3 className={s.caseTitre}>{accentue(c.titre, s.accent)}</h3>
                <p className={s.caseTexte}>{c.texte}</p>
              </li>
            ))}
          </ul>
        </>
      );

    case "refonte":
      return (
        <div className={s.refonte}>
          <div className={s.refonteGauche} data-rv-bloc="left">
            <p className={s.etiquetteHaut}>{section.etiquette}</p>
            <Titre texte={section.titre} />
            <p className={s.refonteTexte}>{sansVeuve(section.texte)}</p>
          </div>
          <div className={s.refonteDroite} data-rv-bloc="right">
            {[section.garde, section.change].map((colonne, i) => (
              <div key={colonne.etiquette}>
                <p className={i === 0 ? s.petiteEtiquette : `${s.petiteEtiquette} ${s.petiteEtiquetteAccent}`}>{colonne.etiquette}</p>
                <ul className={s.lignesFilets}>
                  {colonne.lignes.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

/**
 * LES PAGES DES QUATRE SERVICES (28/11/2026, fiche d'Antonino), sur le
 * design system de l'accueil et de la page Services, dont elles reprennent
 * la barre, le pied de page, l'en-tête animé (`TitreAnime`), le bleu nuit
 * au défilement (`SectionNuit`), l'appel final (`AppelProjet`) et la FAQ.
 *
 * 1. LE HERO, le même gabarit sur les quatre pages, son fond propre : le
 *    fil d'Ariane, le titre sur deux lignes et la phrase à gauche (sans
 *    bouton depuis le 28/11/2026), sur L'IMAGE DU SERVICE, QUI FAIT TOUT
 *    LE FOND (28/11/2026 : sa photo prolongée par Antonino, son sujet à
 *    droite ; sur téléphone, la version verticale, son sujet en bas, le
 *    texte en haut), assombrie de bleu nuit comme l'accueil. (Sans la barre
 *    des trois engagements de la fiche, retirée le 28/11/2026 : « ça fait
 *    trop ».)
 * 2. LES SECTIONS SUR BLANC de la page (`sections`), chacune selon son
 *    type, la liste « Ce qu'on construit » en premier.
 * 3. LE BLEU NUIT DE FIN DE PAGE (`nuit`) : comme sur l'accueil et la page
 *    Services, tout l'écran passe au bleu nuit, d'un seul fond, quand la
 *    première de ces sections atteint 60 % de l'écran ; la section du
 *    dessus bascule avec elles. Puis l'appel final, dans le même bleu nuit.
 * 4. LA FAQ, blanche, qui coupe le bleu nuit d'une ligne nette.
 *
 * Tous les textes viennent de `src/content/{fr,en}/service-pages/`.
 */
export function ServiceDetailPage({ locale, page }: { locale: Locale; page: ServicePageContent }) {
  const { home } = getContent(locale);
  const { hero } = page;
  const faq = page.faq.items.filter((item) => item.a.trim() !== "");

  /* Ce qui bascule au bleu nuit avec la première section sombre : la
     dernière section sur blanc (son bas est encore à l'écran), les
     sections sombres suivantes et l'appel final. */
  const derniereBlanche = page.sections[page.sections.length - 1];
  const bascule = [derniereBlanche ? `#${derniereBlanche.id}` : null, ...page.nuit.slice(1).map((n) => `#${n.id}`), "#appel"]
    .filter(Boolean)
    .join(", ");

  /* LES DONNÉES STRUCTURÉES (30/11/2026, audit SEO) : le service, rattaché
     à l'agence décrite sur l'accueil (même `@id`), et le fil d'Ariane
     affiché dans le hero. */
  const fr = locale === "fr";
  const adresse = `${siteUrl}${path(locale, servicePageRoute(page.key))}`;
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${adresse}#service`,
        name: hero.ariane.nom,
        serviceType: hero.ariane.nom,
        description: page.metaDescription,
        url: adresse,
        inLanguage: fr ? "fr-BE" : "en",
        provider: { "@type": "ProfessionalService", "@id": `${siteUrl}/#organization`, name: organizationName, url: `${siteUrl}/` },
        areaServed: [
          { "@type": "City", name: fr ? "Bruxelles" : "Brussels" },
          { "@type": "Country", name: fr ? "Belgique" : "Belgium" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: organizationName, item: `${siteUrl}${homePath(locale)}` },
          { "@type": "ListItem", position: 2, name: hero.ariane.services, item: `${siteUrl}${path(locale, ROUTES.services)}` },
          { "@type": "ListItem", position: 3, name: hero.ariane.nom, item: adresse },
        ],
      },
    ],
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />
      {/* 1. LE HERO. */}
      {/* La zone du sujet de la photo (`zoneSujet`), où le grain s'efface
          (`fond-voile.module.css`). */}
      <section
        id="top"
        className={`${s.hero} ${FONDS[page.key]}`}
        style={{ "--sujet-paysage": hero.fond.zoneSujet.ordinateur, "--sujet-portrait": hero.fond.zoneSujet.telephone } as CSSProperties}
      >
        {/* Son fond : l'image du service (sa photo prolongée), qui respire
            très lentement, et les lueurs qui passent dessus. */}
        <FondVoile
          voile={page.key}
          image={
            <ImageDeFond
              paysage={hero.fond.ordinateur}
              portrait={hero.fond.telephone}
              cadrage={{ paysage: hero.fond.cadrage.ordinateur, portrait: hero.fond.cadrage.telephone }}
            />
          }
        />
        <div className={`col ${s.heroCol}`}>
          <div className={s.heroGrille}>
            <div className={s.heroTexte}>
              <nav className={s.ariane} aria-label={hero.ariane.libelle}>
                <ol>
                  <li>
                    <Link href={path(locale, ROUTES.services)}>{hero.ariane.services}</Link>
                  </li>
                  <li aria-current="page">{hero.ariane.nom}</li>
                </ol>
              </nav>
              <h1 className={s.heroTitre}>
                {/* DEUX LIGNES SUR ORDINATEUR (05/12/2026, demande
                    d'Antonino), chacune faite de morceaux : les lignes du
                    téléphone et de la tablette, qui y passent à la ligne
                    l'un après l'autre. `--rang` : la place du morceau dans
                    tout le titre, pour son arrivée. Une espace après chaque
                    morceau sauf le dernier, pour que les mots restent
                    séparés dans le texte de la page. */}
                {hero.lignes.map((groupe, g) => (
                  <span key={g} className={s.heroLigne}>
                    {groupe.map((morceau, k) => {
                      const rang = hero.lignes.slice(0, g).reduce((n, l) => n + l.length, 0) + k;
                      const dernier = g === hero.lignes.length - 1 && k === groupe.length - 1;
                      return (
                        <span key={morceau} className={s.heroMorceau} style={{ "--rang": rang } as CSSProperties}>
                          {accentue(morceau, s.heroAccent)}
                          {dernier ? null : " "}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </h1>
              {/* Sans le bouton « Réserver un appel de 30 min » (retiré le
                  28/11/2026, demande d'Antonino) : l'appel final et la FAQ
                  y mènent plus bas. */}
              <p className={s.heroPhrase}>{sansVeuve(hero.texte)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LES SECTIONS SUR BLANC. */}
      {page.sections.map((section) => (
        <Band key={section.id} id={section.id} className={`svp-clair ${s.zone} ${MARGES[section.type] ?? ""}`}>
          {section.type === "flux" ? <Flux section={section} photo={hero.photo} focus={hero.focus} /> : <Contenu section={section} locale={locale} />}
        </Band>
      ))}

      {/* 3. LE BLEU NUIT DE FIN DE PAGE : la première section sombre pose
          le bleu nuit (`SectionNuit`) ; les suivantes, plus loin de la
          précédente (`premiere` ou non). */}
      {page.nuit.map((section, i) => (
        <Band key={section.id} id={section.id} className={`svp-clair ${s.zone} ${i === 0 ? s.mNuitPremiere : s.mNuit}`}>
          {i === 0 ? <SectionNuit aussi={bascule} /> : null}
          <Contenu section={section} locale={locale} />
        </Band>
      ))}

      {/* L'APPEL FINAL DE L'ACCUEIL, dans le même bleu nuit : sa question et
          sa phrase propres à la page ; le champ et ses exemples, ceux de
          l'accueil. */}
      <AppelProjet locale={locale} appel={{ ...home.appel, ...page.appel }} className={s.appel} />

      {/* 4. LA FAQ DE L'ACCUEIL. */}
      {faq.length > 0 && (
        <Band id="faq" className="rf-section">
          <div data-rv-bloc="left">
            <Lede title={page.faq.title} accents={[page.faq.accent]} />
          </div>
          <div className="section-gap-sm">
            <FaqAccordion items={faq} apparition="left" />
            <p className="faq-suite">
              {page.faq.more}
              <Link className="go" href={bookingHref(locale)}>
                {ctaLabel[locale]}
                <ArrowRight aria-hidden />
              </Link>
            </p>
          </div>
        </Band>
      )}
    </Shell>
  );
}

/* LES FLUX (page Intégration) : la photo du service reste à l'écran à
   gauche pendant que les trois exemples défilent à droite. */
function Flux({ section, photo, focus }: { section: Extract<SectionService, { type: "flux" }>; photo: string; focus: string }) {
  return (
    <div className={s.flux}>
      <div className={s.fluxPhoto} data-rv-fixe="">
        <Image src={photo} alt="" fill sizes="(max-width: 1024px) 92vw, 36vw" style={{ objectPosition: focus }} />
      </div>
      <div className={s.fluxDroite}>
        <div data-rv-bloc="bottom" data-rv-vue="">
          <Titre texte={section.titre} />
          <p className={s.fluxIntro}>{sansVeuve(section.texte)}</p>
        </div>
        <FluxBlocs blocs={section.blocs} />
      </div>
    </div>
  );
}
