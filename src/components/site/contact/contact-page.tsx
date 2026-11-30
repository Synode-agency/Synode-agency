import { Band, Shell } from "@/components/site/shell";
import { SectionNuit } from "@/components/site/section-nuit";
import { ContactForm } from "@/components/site/contact-form";
import { accentue } from "@/components/site/service-detail/accentue";
import { ANCHORS, ROUTES, bookingAnchor, getContent, homePath, path, type Locale } from "@/content";
import { organizationAlternateName, organizationName, sameAsField } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";
import { sansVeuve } from "@/lib/sans-veuve";
import { AgendaContact } from "./agenda-contact";
import r from "../realisations/realisations.module.css";
import s from "./contact.module.css";

/**
 * LA PAGE CONTACT (29/11/2026, fiche « Page Contact de Synode »
 * d'Antonino, maquette `maquette-contact.dc.html`), sur le design system
 * des pages Réalisations et À propos (`realisations.module.css` : le hero,
 * les jetons des sections, les titres) :
 *
 * 1. LE HERO, son halo derrière l'agenda : à gauche, le titre, la phrase et
 *    les trois promesses ; à droite, L'AGENDA (`#reserver`, l'ancre des
 *    boutons de toutes les pages), chargé seulement au clic.
 * 2. VOUS PRÉFÉREZ ÉCRIRE ? : le texte, l'e-mail et la mention sur les
 *    données à gauche, le formulaire à droite (sa logique inchangée).
 * 3. CE QUI SE PASSE ENSUITE, dans le bleu nuit au défilement, comme sur
 *    l'accueil (la section du formulaire bascule avec elle), sans appel
 *    final : toute la page en est un. Puis le pied de page.
 *
 * Tous les textes viennent de `src/content/{fr,en}/contact.ts`.
 */
export function ContactPage({ locale }: { locale: Locale }) {
  const { contact, site } = getContent(locale);
  const fr = locale === "fr";
  const url = `${siteUrl}${path(locale, ROUTES.contact)}`;

  /* LES DONNÉES STRUCTURÉES : la page (`ContactPage`) et l'agence
     (`Organization`, la même que celle de l'accueil), son e-mail et sa
     ville. */
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#page`,
        url,
        name: contact.metaTitle,
        description: contact.metaDescription,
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
        email: site.email,
        telephone: site.telephone,
        address: { "@type": "PostalAddress", addressLocality: fr ? "Bruxelles" : "Brussels", addressCountry: "BE" },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email, telephone: site.telephone, availableLanguage: ["fr", "en"] },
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
          <div className={`${r.grille} ${s.heroGrille}`}>
            <div className={s.heroTexte}>
              <h1 className={r.titre}>
                {contact.hero.lignes.map((ligne, i) => (
                  <span key={ligne} className={i === 1 ? `${r.ln} ${r.ln2}` : r.ln}>
                    <span>{accentue(ligne, r.titreAccent)}</span>
                    {i === 0 ? " " : null}
                  </span>
                ))}
              </h1>
              <p className={`${r.lead} ${r.entree} ${s.lead}`}>{sansVeuve(contact.hero.text)}</p>
              <ul className={`${s.faits} ${r.entree}`}>
                {contact.hero.faits.map((f) => (
                  <li key={f.titre} className={s.fait}>
                    <span className={s.faitTitre}>{f.titre}</span>
                    <span className={s.faitDetail}>{f.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div id={bookingAnchor(locale)} className={`${s.agendaCol} ${r.entree}`}>
              <AgendaContact locale={locale} copy={contact.booking} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. VOUS PRÉFÉREZ ÉCRIRE ? */}
      <Band id={ANCHORS.form} className={`svp-clair ${r.zone} ${s.mEcrire}`}>
        <div className={`${r.grille} ${s.ecrire}`}>
          <div className={s.ecrireTexte} data-rv-bloc="left">
            <h2 className={r.h2}>
              {contact.write.lignes[0]}
              <br />
              {accentue(contact.write.lignes[1], r.accent)}
            </h2>
            <p className={s.ecrirePhrase}>{sansVeuve(contact.write.text)}</p>
            <a className={s.mail} href={`mailto:${site.email}`}>
              {site.email}{" "}
              <span className={s.fleche} aria-hidden="true">
                →
              </span>
            </a>
            {/* Le téléphone d'Antonino, sous l'e-mail et dans le même style
                (30/11/2026). */}
            <a className={`${s.mail} ${s.tel}`} href={site.telephoneLien}>
              {site.telephone}{" "}
              <span className={s.fleche} aria-hidden="true">
                →
              </span>
            </a>
            <p className={s.rgpd}>
              {contact.write.rgpd}{" "}
              <a href={path(locale, ROUTES.privacy)}>{contact.write.rgpdLien}</a>
            </p>
          </div>
          <div className={s.formulaire} data-rv-bloc="right">
            <ContactForm locale={locale} form={contact.form} variante="refonte" />
          </div>
        </div>
      </Band>

      {/* 3. CE QUI SE PASSE ENSUITE : le bleu nuit (`SectionNuit`) ; la
          section du formulaire bascule avec elle. */}
      <Band id="ensuite" className={`svp-clair ${r.zone} ${s.mEnsuite}`}>
        <SectionNuit aussi={`#${ANCHORS.form}`} />
        <div className={s.enteteDeux} data-rv-bloc="bottom" data-rv-vue="">
          <h2 className={`${r.h2} ${s.titreEnsuite}`}>{accentue(contact.next.title, r.accent)}</h2>
          <p className={s.phraseDroite}>{sansVeuve(contact.next.phrase)}</p>
        </div>
        <ol className={s.etapes} data-rv-groupe="left" data-rv-pas="70">
          {contact.next.items.map((e, i) => (
            <li key={e.titre} className={s.etape}>
              <h3 className={s.etapeTitre}>{e.titre}</h3>
              <p className={s.etapeTexte}>{sansVeuve(e.texte)}</p>
              {i < contact.next.items.length - 1 ? (
                <span className={s.etapeFleche} aria-hidden="true">
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </Band>
    </Shell>
  );
}
