import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { RealisationsPage } from "@/components/site/realisations/realisations-page";
import { ROUTES, REALISATIONS } from "@/content";

const page = REALISATIONS["fr"];
const base = pageMetadata({ locale: "fr", route: ROUTES.work, title: page.meta.title, description: page.meta.description });
/* La carte de partage : une capture de Nexus, le premier projet, au format
   des cartes (1200 x 630, en JPEG léger : WhatsApp n'affiche pas l'aperçu
   d'une image trop lourde). */
const image = { url: "/images/realisations/partage-nexus.jpg", width: 1200, height: 630, alt: page.projets[0].nom };

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [image] },
  twitter: { ...base.twitter, images: [image.url] },
};

export default function Page() {
  return <RealisationsPage locale="fr" page={page} />;
}
