import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AProposPage } from "@/components/site/a-propos/a-propos-page";
import { A_PROPOS, ROUTES } from "@/content";

const page = A_PROPOS["en"];

export const metadata: Metadata = pageMetadata({ locale: "en", route: ROUTES.about, title: page.meta.title, description: page.meta.description });

export default function Page() {
  return <AProposPage locale="en" page={page} />;
}
