import { metadataCarte, PageCarte } from "@/components/carte/page-carte";

/* La carte de visite virtuelle d’Antonino (voir `@/lib/cartes`). */
export const metadata = metadataCarte("antonino");

export default function Page() {
  return <PageCarte slug="antonino" />;
}
