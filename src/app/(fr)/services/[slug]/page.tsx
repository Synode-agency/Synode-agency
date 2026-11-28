import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/site/service-detail/service-detail-page";
import { SERVICE_KEYS, findServicePage, servicePageRoute, serviceSlug } from "@/content";

/* LES PAGES DES QUATRE SERVICES (28/11/2026) : `/services/logiciel`,
   `/services/ia`, `/services/integration`, `/services/web`. Seules ces
   adresses existent ; une autre reçoit la 404 globale, comme les
   réalisations. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_KEYS.map((key) => ({ slug: serviceSlug("fr", key) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = findServicePage("fr", slug);
  if (!page) return {};
  return pageMetadata({ locale: "fr", route: servicePageRoute(page.key), title: page.metaTitle, description: page.metaDescription });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = findServicePage("fr", slug);
  if (!page) notFound();
  return <ServiceDetailPage locale="fr" page={page} />;
}
