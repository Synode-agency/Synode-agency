import { existsSync } from "node:fs";
import { join } from "node:path";
import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Band, Shell } from "@/components/site/shell";
import { Lede } from "@/components/site/lede";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { AppelProjet } from "@/components/site/appel-projet";
import { ApproachScroll } from "@/components/site/approach-scroll";
import { MethodeScroll } from "@/components/site/methode-scroll";
import { SectionNuit } from "@/components/site/section-nuit";
import { TemoignagesBand } from "@/components/site/temoignages-band";
import { ServicesSplit } from "@/components/site/services-split";
import { InclusCartes } from "@/components/site/inclus-carte";
import { TitreAnime } from "@/components/site/titre-anime";
import { FondVoile } from "@/components/site/fond-voile";
import { ROUTES, getContent, homePath, includedAnchor, path, serviceAnchor, type Locale } from "@/content";
import { ctaLabel } from "@/content/cta";
import { bookingHref, servicePageHref } from "@/lib/routes";
import { organizationName } from "@/lib/organization";
import { sansVeuve } from "@/lib/sans-veuve";
import { siteUrl } from "@/lib/site-url";
import m from "./services-page.module.css";

/* Une ligne du titre du hero, avec son mot en couleur (`.title-accent`). */
function ligneTitre(ligne: string, accents: readonly string[]): ReactNode[] {
  const motif = new RegExp(`(${accents.map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return ligne
    .split(motif)
    .filter(Boolean)
    .map((part, i) =>
      accents.includes(part) ? (
        <span key={i} className="title-accent">
          {part}
        </span>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
}

/* Un texte sur deux lignes (le nom d'un service). L'espace avant le
   retour à la ligne garde les mots séparés quand celui-ci est masqué (la
   liste des services du hero, sur ordinateur). */
function deuxLignes(lignes: readonly string[]): ReactNode {
  return lignes.map((ligne, i) => (
    <Fragment key={i}>
      {i > 0 ? (
        <>
          {" "}
          <br />
        </>
      ) : null}
      {ligne}
    </Fragment>
  ));
}

/**
 * LA PAGE SERVICES, REFAITE LE 27/11/2026 (fiche d'Antonino), sur le
 * design system de l'accueil, dont elle reprend les composants :
 *
 * 1. le hero bleu nuit texturé : le titre, la phrase et la barre des
 *    quatre services, qui mène à chacun ;
 * 2. « Notre approche », centrée, sans photos (`ApproachScroll`) ;
 * 3. les quatre services, à côté d'une photo qui reste à l'écran
 *    (`ServicesSplit`), sous l'en-tête animé de l'accueil (`TitreAnime`) ;
 * 4. D'UN SEUL FOND BLEU NUIT, comme « Notre méthode » et l'appel final de
 *    l'accueil (`SectionNuit`, le calque fixe : aucune ligne entre les
 *    sections) : « Inclus dans chaque projet », le chiffrage (le composant
 *    de « Notre méthode ») et l'appel final de l'accueil ;
 * 5. la FAQ de l'accueil, blanche, qui coupe le bleu nuit d'une ligne nette.
 *
 * Tous les textes viennent de `src/content/{fr,en}/services.ts` ; l'appel
 * final, de l'accueil (les mêmes textes).
 */
export function ServicesPage({ locale }: { locale: Locale }) {
  const { services: s, home, site: { nav } } = getContent(locale);
  const faq = s.faq.items.filter((item) => item.a.trim() !== "");
  const items = s.items.map((item) => ({ ...item, anchor: serviceAnchor(locale, item.key), href: servicePageHref(locale, item.key) }));

  /* LES DONNÉES STRUCTURÉES (04/12/2026, audit SEO) : la page, une
     collection (`CollectionPage`) des quatre services dans l'ordre de la
     page, chacun vers sa page, rattachée au site et à l'agence de l'accueil
     (mêmes `@id`) ; et le fil d'Ariane, Synode puis Services. */
  const adresse = `${siteUrl}${path(locale, ROUTES.services)}`;
  const libelle = nav.find((n) => n.href === ROUTES.services)?.label ?? "Services";
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: s.metaTitle,
        description: s.metaDescription,
        inLanguage: locale === "fr" ? "fr-BE" : "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${adresse}#fil` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name.join(" "),
            url: `${siteUrl}${item.href}`,
          })),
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
      {/* 1. LE HERO : le fond et le titre de celui de l'accueil, aligné à
          gauche, la lueur en haut à gauche ; ses lignes arrivent comme
          celles de l'accueil, la phrase et la barre en fondu ensuite
          (`refonte.css`). */}
      <section id="top" className="services-hero">
        {/* Le fond : ses lueurs se posent à l'arrivée (28/11/2026). */}
        <FondVoile voile="services" />
        <div className="col services-hero-col">
          {/* Le titre et la phrase, centrés dans la place au-dessus de la
              barre (comme ceux de l'accueil) ; alignés à gauche sur
              téléphone. */}
          <div className="services-hero-copie">
            <h1 className="services-hero-titre">
              {s.hero.title.split("\n").map((ligne, i) => (
                <Fragment key={ligne}>
                  {i > 0 ? " " : null}
                  <span className={`hero-title-line hero-title-line--${i + 1}`}>
                    {ligne.split("|").map((morceau, j) => (
                      <Fragment key={j}>
                        {j > 0 ? (
                          <>
                            {" "}
                            <br className="hero-title-br" />
                          </>
                        ) : null}
                        {ligneTitre(morceau, s.hero.accents)}
                      </Fragment>
                    ))}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className="services-hero-texte">{sansVeuve(s.hero.subtitle)}</p>
          </div>
          {/* La barre des quatre services, qui termine le hero : une colonne
              par service, chacune mène à la page du service (28/11/2026 ;
              à son bloc plus bas avant). */}
          <nav className="services-barre" aria-label={s.hero.tilesLabel}>
            <ul>
              {items.map((item) => (
                <li key={item.key}>
                  <Link href={item.href}>
                    <span className="services-barre-nom">{deuxLignes(item.name)}</span>
                    <span className="services-barre-bas">
                      <span className="services-barre-ligne">{item.line}</span>
                      <span className="services-barre-fleche" aria-hidden="true">
                        <ArrowRight />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* 2. NOTRE APPROCHE, centrée, sans photos. */}
      <ApproachScroll label={s.approach.label} text={s.approach.text} accents={s.approach.accents} centre />

      {/* 3. LES QUATRE SERVICES. L'identifiant `services` est celui de la
          section des services de l'accueil : même en-tête, mêmes règles. */}
      <Band id="services" className="rf-section svp-clair">
        {/* L'en-tête puis les services montent par le bas, quand on les
            voit (`data-rv-vue`, 28/11/2026, demande d'Antonino) ; le titre
            animé et la photo qui suit continuent leur propre animation. */}
        <div className="section-heading home-section-heading" data-rv-bloc="bottom" data-rv-vue="">
          <TitreAnime prefix={s.list.prefix} rotating={s.list.rotating} full={s.list.full} fullEnd={s.list.fullEnd} />
          <p className="section-etiquette">{s.list.etiquette}</p>
        </div>
        <ServicesSplit items={items} button={s.list.button} />
      </Band>

      {/* 4a. INCLUS DANS CHAQUE PROJET : ici commence le bleu nuit, qui va
          jusqu'à l'appel final. Le bas des services bascule avec lui. */}
      <Band id={includedAnchor(locale)} className={`rf-section svp-clair svp-inclus ${m.inclus}`}>
        <SectionNuit aussi="#services, #etapes, #temoignages, #appel" />
        <div className={m.entete}>
          <h2 className={m.titre}>
            {s.included.title} <em>{s.included.accent}</em>
          </h2>
          <p className={m.texte}>{sansVeuve(s.included.text)}</p>
        </div>
        {/* Les quatre photos « Inclus » (27/11/2026, fournies par Antonino
            et passées au ton bleu nuit de celles des services), dans
            `public/images/services/` ; si un fichier manque, un bloc bleu
            nuit tient sa place. Au survol ou au toucher, une carte devient
            texte (`InclusCartes`). */}
        <InclusCartes
          more={s.included.more}
          less={s.included.less}
          items={s.included.items.map((item) => ({
            title: item.title,
            text: item.text,
            detail: item.detail,
            photo: existsSync(join(process.cwd(), "public", item.image)) ? (
              <Image src={item.image} alt="" fill sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw" />
            ) : null,
          }))}
        />
        <p className={m.recurrent}>
          {s.included.recurring.before}
          <em>{s.included.recurring.accent}</em>
          {sansVeuve(s.included.recurring.after)}
        </p>
      </Band>

      {/* 4b. COMMENT NOUS CHIFFRONS : le composant de « Notre méthode »,
          dans le bleu nuit posé au-dessus (`nuit={false}`). */}
      <MethodeScroll methode={s.pricing} nuit={false} />

      {/* 4c. CE QU'EN DISENT NOS CLIENTS : la section de l'accueil, dans le
          même bleu nuit (29/11/2026, demande d'Antonino). */}
      <TemoignagesBand locale={locale} />

      {/* 4d. L'APPEL FINAL DE L'ACCUEIL, dans le même bleu nuit, avec sa
          propre question, tournée vers les services (27/11/2026, demande
          d'Antonino) ; le champ et ses exemples restent ceux de l'accueil. */}
      <AppelProjet locale={locale} appel={{ ...home.appel, ...s.appel }} />

      {/* 5. LA FAQ DE L'ACCUEIL. */}
      {faq.length > 0 && (
        <Band id="faq" className="rf-section">
          <div data-rv-bloc="left">
            <Lede title={s.faq.title} accents={[s.faq.accent]} />
          </div>
          <div className="section-gap-sm">
            <FaqAccordion items={faq} apparition="left" />
            <p className="faq-suite">
              {s.faq.more}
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
