import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { EtudeDeCasPage } from "@/components/site/realisations/etude-de-cas-page";
import { ETUDES, ROUTES, findEtude } from "@/content";

/* Seules les adresses générées existent. Une adresse inconnue est refusée
   dès le routage et reçoit la 404 globale (`global-not-found.tsx`) : avec
   deux layouts racine, `notFound()` servait une page vide (constat C30 de
   l'audit du 23/11/2026). */
export const dynamicParams = false;

export function generateStaticParams() {
  return ETUDES["fr"].map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const etude = findEtude("fr", slug);
  if (!etude) return {};
  const base = pageMetadata({ locale: "fr", route: `${ROUTES.work}/${slug}`, title: etude.meta.title, description: etude.meta.description });
  /* La carte de partage : la grande capture du projet, au format des cartes
     (1200 x 630, en JPEG léger : WhatsApp n'affiche pas l'aperçu d'une
     image trop lourde). */
  const image = { url: `/images/realisations/partage-${etude.slug}.jpg`, width: 1200, height: 630, alt: etude.ecrans.principale.image.alt };
  return { ...base, openGraph: { ...base.openGraph, images: [image] }, twitter: { ...base.twitter, images: [image.url] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const etude = findEtude("fr", slug);
  if (!etude) notFound();
  return <EtudeDeCasPage locale="fr" etude={etude} />;
}
