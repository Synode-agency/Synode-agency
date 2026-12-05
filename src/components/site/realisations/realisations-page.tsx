import Image from "next/image";
import Link from "next/link";
import { Band, Shell } from "@/components/site/shell";
import { AppelProjet } from "@/components/site/appel-projet";
import { SectionNuit } from "@/components/site/section-nuit";
import { TitreAnime } from "@/components/site/titre-anime";
import { TexteRevele } from "@/components/site/service-detail/texte-revele";
import { accentue } from "@/components/site/service-detail/accentue";
import { ROUTES, findEtude, getContent, homePath, path, type Locale, type PageRealisations, type ProjetPhare, type SiteClient } from "@/content";
import { organizationName } from "@/lib/organization";
import { sansVeuve } from "@/lib/sans-veuve";
import { siteUrl } from "@/lib/site-url";
import { NexusShowcase } from "./nexus-showcase";
import { CooryVisuel } from "./coory-visuel";
import s from "./realisations.module.css";

/**
 * UN PROJET PHARE (Nexus, puis Coory) : le texte sur 5 colonnes et la
 * carte animée sur 6, chacun arrivant de son côté. Nexus a son texte à
 * gauche et sa carte claire à droite ; Coory, sa carte sombre à gauche.
 */
function ProjectFeature({
  locale,
  projet,
  libelles,
  illustration,
  apercu,
}: {
  locale: Locale;
  projet: ProjetPhare;
  libelles: PageRealisations["libelles"];
  illustration: string;
  /** La description de l'image fixe qui précède l'animation (la façade,
   *  05/12/2026, audit SEO : voir `apercu-visuel.tsx`). */
  apercu?: string;
}) {
  const inverse = projet.slug === "coory";
  const href = path(locale, `${ROUTES.work}/${projet.slug}`);
  return (
    <article className={inverse ? `${s.projet} ${s.projetInverse}` : s.projet}>
      <div className={s.projetTexte} data-rv-bloc={inverse ? "right" : "left"}>
        <p className={s.categorie}>{projet.categorie}</p>
        <h2 className={s.projetNom}>{projet.nom}</h2>
        <p className={s.accroche}>{projet.accroche}</p>
        <p className={s.description}>{sansVeuve(projet.description)}</p>
        <p className={s.fait}>
          {libelles.fait} <span>{projet.fait}</span>
        </p>
        <p className={s.statut}>
          {libelles.statut} <span>{projet.statut}</span>
        </p>
        {projet.note ? <p className={s.note}>{sansVeuve(projet.note)}</p> : null}
        <Link href={href} className={`btn ${s.bouton} ${s.boutonContour}`}>
          <span className="btn-lib">
            {libelles.voir}
            <span className={s.fleche} aria-hidden="true">
              →
            </span>
          </span>
        </Link>
      </div>
      <Link
        href={href}
        className={`${s.carte} ${inverse ? s.carteSombre : s.carteClaire}`}
        aria-label={projet.lienCarte}
        data-rv-bloc={inverse ? "left" : "right"}
      >
        {inverse ? (
          <CooryVisuel label={illustration} className={s.fixe} apercu={apercu} />
        ) : (
          <NexusShowcase label={illustration} disposition="ordinateur" apercu={apercu} />
        )}
      </Link>
    </article>
  );
}

/** Un site client : sa capture seule, puis son nom et son domaine sur la même ligne. */
function ClientSiteCard({ site, libelles }: { site: SiteClient; libelles: PageRealisations["libelles"] }) {
  return (
    <li className={s.site}>
      <a
        href={site.url}
        target="_blank"
        rel="noopener"
        className={s.siteImage}
        aria-label={`${libelles.ouvrirSite} ${site.nom} ${libelles.nouvelOnglet}`}
      >
        <Image
          src={site.image.src}
          alt={site.image.alt}
          width={site.image.largeur}
          height={site.image.hauteur}
          sizes="(max-width: 1024px) 92vw, 46vw"
        />
      </a>
      <div className={s.siteTete}>
        <h3 className={s.siteNom}>{site.nom}</h3>
        <a href={site.url} target="_blank" rel="noopener" className={s.siteDomaine}>
          {site.domaine}
          <span className={s.fleche} aria-hidden="true">
            ↗
          </span>
          <span className={s.cache}> {libelles.nouvelOnglet}</span>
        </a>
      </div>
      <p className={s.siteCategorie}>{site.categorie}</p>
      <p className={s.siteTexte}>{sansVeuve(site.description)}</p>
      <p className={s.siteFait}>
        {libelles.fait} <span>{site.fait}</span>
      </p>
    </li>
  );
}

/**
 * LA PAGE RÉALISATIONS (28/11/2026, fiche « Pages Réalisations, Coory et
 * Nexus » d'Antonino, maquette `realisations.dc.html`) :
 *
 * 1. LE HERO, bleu nuit, son halo propre, de toute la hauteur de l'écran
 *    (28/11/2026) : le titre sur deux lignes, qui montent chacune dans
 *    leur masque, et la phrase. Ni fil d'Ariane, ni bouton, ni chiffres.
 * 2. LES PROJETS PHARES, Nexus puis Coory (`ProjectFeature`), chacun avec
 *    son illustration animée qui joue dans sa carte. Toute la carte ouvre
 *    l'étude de cas : l'illustration, inerte, laisse passer le clic.
 * 3. LES SITES WEB : l'en-tête au mot tournant de l'accueil, puis les
 *    quatre sites clients (`ClientSiteCard`) sur deux colonnes.
 * 4. LE BLEU NUIT DE FIN DE PAGE, comme sur l'accueil : tout l'écran passe
 *    au bleu nuit, d'un seul fond, quand la déclaration atteint 60 % de
 *    l'écran (les sites au-dessus basculent avec elle) ; la déclaration
 *    s'éclaire mot par mot, puis l'appel final de l'accueil.
 *
 * Tous les textes viennent de `src/content/{fr,en}/realisations.ts`.
 */
export function RealisationsPage({ locale, page }: { locale: Locale; page: PageRealisations }) {
  const { home, site: { nav } } = getContent(locale);

  /* LES DONNÉES STRUCTURÉES (04/12/2026, audit SEO) : la page, une
     collection (`CollectionPage`) de nos réalisations dans l'ordre de la
     page (les deux études de cas, puis les sites clients, à leur
     adresse), rattachée au site et à l'agence de l'accueil (mêmes `@id`) ;
     et le fil d'Ariane, Synode puis Réalisations. */
  const adresse = `${siteUrl}${path(locale, ROUTES.work)}`;
  const libelle = nav.find((n) => n.href === ROUTES.work)?.label ?? page.meta.title;
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: page.meta.title,
        description: page.meta.description,
        inLanguage: locale === "fr" ? "fr-BE" : "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${adresse}#fil` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            ...page.projets.map((projet) => ({
              name: projet.nom,
              url: `${siteUrl}${path(locale, `${ROUTES.work}/${projet.slug}`)}`,
            })),
            ...page.sites.items.map((client) => ({ name: client.nom, url: client.url })),
          ].map((element, i) => ({ "@type": "ListItem", position: i + 1, ...element })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${adresse}#fil`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: organizationName, item: `${siteUrl}${homePath(locale)}` },
          { "@type": "ListItem", position: 2, name: libelle, item: adresse },
        ],
      },
    ],
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />
      {/* 1. LE HERO. */}
      <section id="top" className={`${s.hero} ${s.heroListe}`}>
        <div className="col">
          <h1 className={s.titre}>
            {page.hero.lignes.map((ligne, i) => (
              <span key={ligne} className={i === 1 ? `${s.ln} ${s.ln2}` : s.ln}>
                <span>{accentue(ligne, s.titreAccent)}</span>
                {i === 0 ? " " : null}
              </span>
            ))}
          </h1>
          <p className={`${s.lead} ${s.entree}`}>{sansVeuve(page.hero.texte)}</p>
        </div>
      </section>

      {/* 2. LES PROJETS PHARES. */}
      <Band id="projets" className={`svp-clair ${s.zone} ${s.mProjets}`}>
        {page.projets.map((projet) => (
          <ProjectFeature
            key={projet.slug}
            locale={locale}
            projet={projet}
            libelles={page.libelles}
            illustration={findEtude(locale, projet.slug)?.hero.illustration ?? projet.nom}
            apercu={findEtude(locale, projet.slug)?.hero.apercu}
          />
        ))}
      </Band>

      {/* 3. LES SITES WEB. */}
      <Band id="sites" className={`svp-clair ${s.zone} ${s.mSites}`}>
        <div data-rv-bloc="bottom" data-rv-vue="">
          <TitreAnime {...page.sites.titre} />
        </div>
        <ul className={s.sites} data-rv-groupe="">
          {page.sites.items.map((site) => (
            <ClientSiteCard key={site.nom} site={site} libelles={page.libelles} />
          ))}
        </ul>
      </Band>

      {/* 4. LE BLEU NUIT DE FIN DE PAGE : la déclaration pose le bleu nuit
          (`SectionNuit`) ; les sites au-dessus et l'appel final basculent
          avec elle. */}
      <Band id="declaration" className={`svp-clair ${s.zone} ${s.mDeclaration}`}>
        <SectionNuit aussi="#sites, #appel" />
        <div className={s.declaration} data-rv-fixe="">
          <TexteRevele texte={page.declaration} taille="l" />
        </div>
      </Band>

      <AppelProjet locale={locale} appel={{ ...home.appel, ...page.appel }} className={s.appel} />
    </Shell>
  );
}
