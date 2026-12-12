import { metadataCarte, PageCarte } from "@/components/carte/page-carte";

/* La carte de visite virtuelle de Killian (voir `@/lib/cartes`). */
export const metadata = metadataCarte("killian");

export default function Page() {
  return <PageCarte slug="killian" />;
}
