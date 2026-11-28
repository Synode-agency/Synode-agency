import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/site/service-detail/service-detail-page";
import { SERVICE_KEYS, findServicePage, servicePageRoute, serviceSlug } from "@/content";

/* THE FOUR SERVICE PAGES (28/11/2026): `/en/services/software`,
   `/en/services/ai`, `/en/services/integration`, `/en/services/web`. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_KEYS.map((key) => ({ slug: serviceSlug("en", key) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = findServicePage("en", slug);
  if (!page) return {};
  return pageMetadata({ locale: "en", route: servicePageRoute(page.key), title: page.metaTitle, description: page.metaDescription });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = findServicePage("en", slug);
  if (!page) notFound();
  return <ServiceDetailPage locale="en" page={page} />;
}
