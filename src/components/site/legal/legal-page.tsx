import { Fragment } from "react";
import Link from "next/link";
import { Band, Shell } from "@/components/site/shell";
import { accentue } from "@/components/site/service-detail/accentue";
import { LEGAL, ROUTES, getContent, path, type Locale } from "@/content";
import r from "../realisations/realisations.module.css";
import s from "./legal.module.css";

/**
 * LES PAGES LÉGALES (refaites le 29/11/2026 à la demande d'Antonino, dans
 * la direction artistique du site, LA HAUTEUR DE LEUR HERO INCHANGÉE).
 *
 * - Le hero : le bleu nuit du site, son halo qui respire et son grain ; le
 *   titre (son mot en couleur) aligné à gauche, à la même taille et entre
 *   les mêmes marges qu'avant.
 * - Le texte, sur blanc : à gauche, le sommaire, qui reste à l'écran (sur
 *   ordinateur) ; à droite, les sections, chacune sous un fin filet.
 *
 * Texte validé le 23/11/2026 (cadre Smart : Productions Associées ASBL). Il
 * vit dans `src/content/{fr,en}/legal.ts`, avec le numéro d'activité Smart
 * (`SMART_ACTIVITY_NUMBER`), affiché seulement une fois connu.
 */
export function LegalPage({ locale, kind }: { locale: Locale; kind: "notice" | "privacy" }) {
  const { legal, site } = getContent(locale);
  const texts = LEGAL[locale];
  const notice = kind === "notice";
  const sections = notice ? texts.notice : texts.privacy;
  const lignes = notice ? legal.noticeLignes : legal.privacyLignes;
  const ancre = (i: number) => `section-${i + 1}`;

  return (
    <Shell locale={locale}>
      <section id="top" className={`${r.hero} ${s.hero}`}>
        <div className="col">
          <h1 className={s.titre}>
            {lignes.map((ligne, i) => (
              <span key={ligne} className={i === 1 ? `${r.ln} ${r.ln2}` : r.ln}>
                <span>{accentue(ligne, r.titreAccent)}</span>
                {i === 0 && lignes.length > 1 ? " " : null}
              </span>
            ))}
          </h1>
        </div>
      </section>

      <Band id="texte" className={`svp-clair ${r.zone} ${s.zoneTexte}`}>
        <div className={`${r.grille} ${s.grille}`}>
          <nav className={s.sommaire} aria-label={legal.sommaire}>
            <p className={s.sommaireTitre}>{legal.sommaire}</p>
            <ol className={s.sommaireListe}>
              {sections.map((section, i) => (
                <li key={section.title}>
                  <a href={`#${ancre(i)}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className={s.corps}>
            {sections.map((section, i) => (
              <section key={section.title} id={ancre(i)} className={s.section}>
                <h2 className={s.sectionTitre}>{section.title}</h2>
                {section.blocks.map((block, j) =>
                  typeof block === "string" ? (
                    <p key={j}>
                      <LegalText text={block} locale={locale} email={site.email} />
                    </p>
                  ) : (
                    <ul key={j}>
                      {block.list.map((item) => (
                        <li key={item}>
                          <LegalText text={item} locale={locale} email={site.email} />
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
            <p className={s.miseAJour}>
              {legal.updated}
              {locale === "fr" ? " : " : ": "}
              {texts.updated}
            </p>
          </div>
        </div>
      </Band>
    </Shell>
  );
}

/* Les marques d'écriture de `src/content/{fr,en}/legal.ts` : gras, adresse e-mail, lien
   externe ou vers l'autre page légale. Un retour à la ligne devient un saut
   de ligne (les adresses). */
const LEGAL_TOKEN = /(\*\*[^*]+\*\*|\{email\}|<<[^|>]+\|[^>]+>>)/g;

function LegalText({ text, locale, email }: { text: string; locale: Locale; email: string }) {
  return (
    <>
      {text.split(LEGAL_TOKEN).map((part, i) => {
        if (!part) return null;
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part === "{email}")
          return (
            <a key={i} href={`mailto:${email}`}>
              {email}
            </a>
          );
        if (part.startsWith("<<") && part.endsWith(">>")) {
          const [label, href] = part.slice(2, -2).split("|");
          if (href === "@privacy")
            return (
              <Link key={i} href={path(locale, ROUTES.privacy)}>
                {label}
              </Link>
            );
          if (href === "@notice")
            return (
              <Link key={i} href={path(locale, ROUTES.legalNotice)}>
                {label}
              </Link>
            );
          return (
            <a key={i} href={href} rel="noopener noreferrer">
              {label}
            </a>
          );
        }
        return part.split("\n").map((line, j) => (
          <Fragment key={`${i}-${j}`}>
            {j > 0 ? <br /> : null}
            {line}
          </Fragment>
        ));
      })}
    </>
  );
}
