import { reponseVCard } from "@/lib/vcard";

/* La fiche contact de Killian, construite une fois au build. */
export const dynamic = "force-static";

export function GET() {
  return reponseVCard("killian");
}
