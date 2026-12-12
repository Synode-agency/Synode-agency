import { reponseVCard } from "@/lib/vcard";

/* La fiche contact d’Antonino, construite une fois au build. */
export const dynamic = "force-static";

export function GET() {
  return reponseVCard("antonino");
}
