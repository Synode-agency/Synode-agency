import type { Widen } from "../types";
import type { erreur as erreurFr } from "../fr/erreur";

/** La page d'erreur, en anglais (voir `../fr/erreur.ts`). */
export const erreur = {
  documentTitle: "Technical problem",
  title: "A technical problem has occurred.",
  accents: ["technical"],
  text: "The page couldn’t be displayed. Please try again in a moment. If the problem persists, email us at",
  retry: "Try again",
  homeCta: "Back to home",
} as const satisfies Widen<typeof erreurFr>;
