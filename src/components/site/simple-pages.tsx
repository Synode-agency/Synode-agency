import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Shell } from "@/components/site/shell";
import { PageSysteme } from "@/components/site/page-systeme";
import { renderLines } from "@/lib/lines";
import { bookingHref, getContent, homePath, type Locale } from "@/content";

/**
 * La confirmation d'envoi (maquette « B, la suite », choisie par Antonino
 * le 28/11/2026) : le message à gauche, les trois étapes qui suivent à
 * droite, la dernière avec le bouton de l'appel.
 *
 * Elle n'est atteinte qu'APRÈS un enregistrement réussi : le formulaire n'y
 * redirige que sur une réponse `ok` du serveur. Elle dit aussi, explicitement,
 * qu'un message n'est pas un rendez-vous : c'est la confusion la plus
 * fréquente sur ce genre de page.
 *
 * Aucun délai de réponse n'est promis : la référence l'interdit tant qu'il
 * n'est pas tenable.
 */
export function ThanksPage({ locale }: { locale: Locale }) {
  const { thanks } = getContent(locale);
  const derniere = thanks.steps.length - 1;

  return (
    <Shell locale={locale}>
      <PageSysteme variante="deux">
        <h1>{renderLines(thanks.title, thanks.accents, "title-accent")}</h1>
        <p className="page-systeme-texte">{thanks.text}</p>
        <ol className="page-systeme-etapes">
          {thanks.steps.map((etape, i) => (
            <li key={etape.title}>
              <h2>{etape.title}</h2>
              <p>{etape.text}</p>
              {i === derniere ? (
                <div className="btn-row">
                  <Link href={bookingHref(locale)} className="btn btn--primary">
                    <span className="btn-lib">
                      {thanks.bookCta}
                      <ArrowRight aria-hidden />
                    </span>
                  </Link>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="btn-row page-systeme-retour">
          <Link href={homePath(locale)} className="btn btn--ghost">
            <span className="btn-lib">{thanks.homeCta}</span>
          </Link>
        </div>
      </PageSysteme>
    </Shell>
  );
}

/**
 * La page 404 (maquette « A », choisie par Antonino le 28/11/2026) : le
 * surtitre, le titre, la phrase et le seul bouton de retour, en plein
 * écran, sans autre lien (sa demande).
 *
 * La 404 globale (`global-not-found.tsx`) sert TOUTES les adresses
 * inconnues, celles sous /en comprises, et ne sait pas laquelle a été
 * demandée : elle reste en français, la langue par défaut.
 */
export function NotFoundPage({ locale }: { locale: Locale }) {
  const { notFound } = getContent(locale);

  return (
    <Shell locale={locale}>
      <PageSysteme>
        <p className="page-systeme-surtitre">{notFound.eyebrow}</p>
        <h1>{renderLines(notFound.title, notFound.accents, "title-accent")}</h1>
        <p className="page-systeme-texte">{notFound.text}</p>
        <div className="btn-row page-systeme-actions">
          <Link href={homePath(locale)} className="btn btn--primary">
            <span className="btn-lib">
              {notFound.homeCta}
              <ArrowRight aria-hidden />
            </span>
          </Link>
        </div>
      </PageSysteme>
    </Shell>
  );
}
