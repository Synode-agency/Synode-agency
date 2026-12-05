import Image from "next/image";
import Link from "next/link";
import { Band, Shell } from "@/components/site/shell";
import { AppelProjet } from "@/components/site/appel-projet";
import { SectionNuit } from "@/components/site/section-nuit";
import { TexteRevele } from "@/components/site/service-detail/texte-revele";
import { accentue } from "@/components/site/service-detail/accentue";
import { ROUTES, getContent, homePath, path, type EtudeDeCas, type ImageRealisation, type Locale } from "@/content";
import { COORY_DEMO } from "@/lib/coory-demo";
import { siteUrl } from "@/lib/site-url";
import { sansVeuve } from "@/lib/sans-veuve";
import { NexusShowcase } from "./nexus-showcase";
import { CooryVisuel } from "./coory-visuel";
import s from "./realisations.module.css";
import { organizationName } from "@/lib/organization";

/** Un titre de section, ses mots entre astérisques en couleur. */
function Titre({ texte, className }: { texte: string; className?: string }) {
  return <h2 className={className ? `${s.h2} ${className}` : s.h2}>{accentue(texte, s.accent)}</h2>;
}

/** Une grande capture, jamais recadrée, et sa légende (« Discovery. Les recherches… »). */
function Capture({
  image,
  titre,
  texte,
  className,
  sizes,
  bloc,
}: {
  image: ImageRealisation;
  titre: string;
  texte: string;
  className?: string;
  sizes: string;
  bloc: string;
}) {
  return (
    <figure className={className ? `${s.capture} ${className}` : s.capture} data-rv-bloc={bloc}>
      <Image src={image.src} alt={image.alt} width={image.largeur} height={image.hauteur} sizes={sizes} />
      <figcaption className={s.legende}>
        <strong>{titre}</strong> {sansVeuve(texte)}
      </figcaption>
    </figure>
  );
}

/**
 * LE GABARIT DES ÉTUDES DE CAS (28/11/2026, fiche « Pages Réalisations,
 * Coory et Nexus » d'Antonino, maquettes `cas-nexus.dc.html` et
 * `cas-coory.dc.html`) : Nexus et Coory, la même structure, deux contenus.
 *
 * 1. LE HERO, bleu nuit, son halo propre : le fil d'Ariane, le titre sur
 *    deux lignes (la seconde toute en couleur) et la phrase. Puis
 *    L'ILLUSTRATION ANIMÉE, détourée, de toute la largeur de la colonne,
 *    32px sous la phrase. Le bleu nuit fait exactement la hauteur de
 *    l'écran (28/11/2026, demande d'Antonino) ; l'illustration déborde
 *    sur le blanc en dessous.
 * 2. LE CONTEXTE, qui s'éclaire mot par mot, et « En bref ».
 * 3. CE QU'ON A CONSTRUIT, une ligne par élément.
 * 4. LES ÉCRANS : une grande capture, les deux téléphones décalés, deux
 *    captures en escalier.
 * 5. LA DÉMO, dans un encadré gris.
 * 6. LE BLEU NUIT DE FIN DE PAGE, comme sur l'accueil : l'IA, les
 *    objectifs (des objectifs, jamais des résultats inventés), puis
 *    l'appel final.
 * 7. LE PROJET SUIVANT, sur blanc, qui coupe le bleu nuit d'une ligne
 *    nette.
 *
 * Tous les textes viennent de `src/content/{fr,en}/realisations.ts`.
 */
export function EtudeDeCasPage({ locale, etude }: { locale: Locale; etude: EtudeDeCas }) {
  const { home } = getContent(locale);
  const { hero, ecrans, demo } = etude;
  const nexus = etude.slug === "nexus";
  const realisations = path(locale, ROUTES.work);

  /* La démo de Coory : son adresse et ses identifiants viennent des
     variables Netlify, jamais du code (`COORY_DEMO`). Sans adresse, pas de
     bouton. */
  const lienDemo = demo.lien === "coory" ? COORY_DEMO.url : demo.lien;
  const identifiants =
    demo.lien === "coory" && demo.identifiants && COORY_DEMO.email && COORY_DEMO.password
      ? [
          { libelle: demo.identifiants.adresse, valeur: COORY_DEMO.email },
          { libelle: demo.identifiants.motDePasse, valeur: COORY_DEMO.password },
        ]
      : [];

  const fil = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: organizationName, item: `${siteUrl}${homePath(locale)}` },
      { "@type": "ListItem", position: 2, name: hero.ariane.realisations, item: `${siteUrl}${realisations}` },
      { "@type": "ListItem", position: 3, name: etude.nom, item: `${siteUrl}${path(locale, `${ROUTES.work}/${etude.slug}`)}` },
    ],
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fil) }} />

      {/* 1. LE HERO. */}
      <section id="top" className={`${s.hero} ${s.heroCas} ${nexus ? s.heroNexus : s.heroCoory}`}>
        <div className={s.heroBlanc} aria-hidden="true" />
        <div className="col">
          <nav className={`${s.ariane} ${s.entree}`} aria-label={hero.ariane.libelle}>
            <ol>
              <li>
                <Link href={realisations}>{hero.ariane.realisations}</Link>
              </li>
              <li aria-current="page">{etude.nom}</li>
            </ol>
          </nav>
          <h1 className={s.titre}>
            {hero.lignes.map((ligne, i) => (
              <span key={ligne} className={i === 1 ? `${s.ln} ${s.ln2}` : s.ln}>
                <span>{accentue(ligne, s.titreAccent)}</span>
                {i === 0 ? " " : null}
              </span>
            ))}
          </h1>
          <p className={`${s.lead} ${s.entree}`}>{sansVeuve(hero.texte)}</p>
          <div className={`${s.visuel} ${s.entree}`}>
            {nexus ? <NexusShowcase label={hero.illustration} /> : <CooryVisuel label={hero.illustration} className={s.fixe} adaptable />}
          </div>
        </div>
      </section>

      {/* 2. LE CONTEXTE ET « EN BREF ». */}
      <Band id="contexte" className={`svp-clair ${s.zone} ${s.mContexte}`}>
        <div className={s.grille}>
          <div className={s.contexteTexte} data-rv-bloc="left">
            <p className={s.etiquetteHaut}>{etude.contexte.etiquette}</p>
            <TexteRevele texte={etude.contexte.texte} taille="m" />
          </div>
          <div className={s.bref} data-rv-groupe="right" data-rv-pas="80">
            <p className={s.petiteEtiquette}>{etude.enBref.etiquette}</p>
            {etude.enBref.lignes.map((l) => (
              <div key={l.libelle} className={s.brefLigne}>
                <p className={s.brefLibelle}>{l.libelle}</p>
                <p className={s.brefValeur}>{l.valeur}</p>
              </div>
            ))}
          </div>
        </div>
      </Band>

      {/* 3. CE QU'ON A CONSTRUIT. */}
      <Band id="construit" className={`svp-clair ${s.zone} ${s.mConstruit}`}>
        <div className={s.enteteListe} data-rv-bloc="bottom" data-rv-vue="">
          <Titre texte={etude.construit.titre} />
          <p className={s.etiquetteDroite}>{etude.nom}</p>
        </div>
        <ul className={s.liste} data-rv-groupe="left" data-rv-pas="80">
          {etude.construit.lignes.map((l) => (
            <li key={l.titre} className={s.ligne}>
              <h3 className={s.ligneTitre}>{l.titre}</h3>
              <p className={s.ligneTexte}>{sansVeuve(l.texte)}</p>
            </li>
          ))}
        </ul>
      </Band>

      {/* 4. LES ÉCRANS. */}
      <Band id="ecrans" className={`svp-clair ${s.zone} ${s.mEcrans}`}>
        <Capture {...ecrans.principale} className={s.capturePrincipale} sizes="(max-width: 1440px) 92vw, 1280px" bloc="rise" />
        <div className={`${s.grille} ${s.telephone}`}>
          <div className={s.telTexte} data-rv-bloc="left">
            <p className={s.telEtiquette}>{ecrans.telephone.etiquette}</p>
            <h3 className={s.telTitre}>{accentue(ecrans.telephone.titre, s.accent)}</h3>
            <p className={s.telPhrase}>{sansVeuve(ecrans.telephone.texte)}</p>
            <ul className={s.legendesTel}>
              {ecrans.telephone.legendes.map((l) => (
                <li key={l.titre} className={s.legendeTel}>
                  <strong>{l.titre}</strong> {sansVeuve(l.texte)}
                </li>
              ))}
            </ul>
          </div>
          <div className={s.telImages} data-rv-groupe="rise" data-rv-pas="180">
            {ecrans.telephone.images.map((image) => (
              <div key={image.src} className={s.telImage}>
                <Image src={image.src} alt={image.alt} width={image.largeur} height={image.hauteur} sizes="(max-width: 640px) 46vw, 290px" />
              </div>
            ))}
          </div>
        </div>
        <div className={`${s.grille} ${s.escalier}`} data-rv-groupe="">
          <Capture {...ecrans.escalier[0]} className={s.marche1} sizes="(max-width: 1024px) 92vw, 70vw" bloc="left" />
          <Capture {...ecrans.escalier[1]} className={s.marche2} sizes="(max-width: 1024px) 92vw, 70vw" bloc="right" />
        </div>
      </Band>

      {/* 5. LA DÉMO. */}
      <Band id="demo" className={`svp-clair ${s.zone} ${s.mDemo}`}>
        <div className={`${s.grille} ${s.demo}`} data-rv-bloc="bottom">
          <div className={s.demoTexte}>
            <p className={s.demoEtiquette}>{demo.etiquette}</p>
            <Titre texte={demo.titre} />
            <p className={s.demoPhrase}>{sansVeuve(demo.texte)}</p>
          </div>
          {lienDemo || identifiants.length > 0 ? (
            <div className={s.demoDroite}>
              {identifiants.length > 0 ? (
                <p className={s.identifiants}>
                  {identifiants.map((id, i) => (
                    <span key={id.libelle}>
                      {i > 0 ? <br /> : null}
                      {id.libelle} <strong>{id.valeur}</strong>
                    </span>
                  ))}
                </p>
              ) : null}
              {lienDemo ? (
                <a href={lienDemo} target="_blank" rel="noopener" className={`btn ${s.bouton} ${s.boutonPlein}`}>
                  <span className="btn-lib">
                    {demo.bouton}
                    <span className={s.fleche} aria-hidden="true">
                      ↗
                    </span>
                    <span className={s.cache}> {demo.nouvelOnglet}</span>
                  </span>
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </Band>

      {/* 6. LE BLEU NUIT DE FIN DE PAGE : l'IA pose le bleu nuit
          (`SectionNuit`) ; la démo au-dessus, les objectifs et l'appel
          final basculent avec elle. */}
      <Band id="ia" className={`svp-clair ${s.zone} ${s.mIa}`}>
        <SectionNuit aussi="#demo, #objectifs, #appel" />
        <div data-rv-bloc="bottom" data-rv-vue="">
          <h2 className={s.h2}>
            {etude.ia.lignes[0]}
            <br />
            {accentue(etude.ia.lignes[1], s.accent)}
          </h2>
        </div>
        <p className={s.iaTexte} data-rv-bloc="bottom">
          {sansVeuve(etude.ia.texte)}
        </p>
        <p className={s.iaCitation} data-rv-bloc="bottom">
          {sansVeuve(etude.ia.citation)}
        </p>
      </Band>
      <Band id="objectifs" className={`svp-clair ${s.zone} ${s.mObjectifs}`}>
        <div className={s.objTete}>
          <div data-rv-bloc="left">
            <Titre texte={etude.objectifs.titre} />
          </div>
          <p className={s.objNote} data-rv-bloc="right">
            {etude.objectifs.note}
          </p>
        </div>
        <ul className={s.colonnes} data-rv-groupe="bottom" data-rv-pas="100">
          {etude.objectifs.items.map((item) => (
            <li key={item} className={s.colonne}>
              {sansVeuve(item)}
            </li>
          ))}
        </ul>
      </Band>
      <AppelProjet locale={locale} appel={{ ...home.appel, ...etude.appel }} className={s.appel} />

      {/* 7. LE PROJET SUIVANT. */}
      <Band id="suivant" className={`svp-clair ${s.zone}`}>
        <Link href={path(locale, `${ROUTES.work}/${etude.suivant.slug}`)} className={s.suivant}>
          <span>
            <span className={s.suivantLibelle}>{etude.suivant.libelle}</span>
            <span className={s.suivantNom}>{etude.suivant.nom}</span>
          </span>
          <span className={s.fleche} aria-hidden="true">
            →
          </span>
        </Link>
      </Band>
    </Shell>
  );
}
