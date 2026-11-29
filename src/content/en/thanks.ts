import { ctaLabel } from "../cta";
import type { SiteContent } from "../types";

/** La page affichée après l'envoi du formulaire (`/thanks`, hors index). */
export const thanks = {
  metaTitle: "Message received",
  title: "Your message has been received.",
  accents: ["message"],
  text: "We’ve saved it. Here’s what happens next.",
  steps: [
    {
      title: "An acknowledgement",
      text: "A confirmation email is on its way to the address you gave.",
    },
    {
      title: "Our reply",
      text: "We’ll read your request and get back to you by email.",
    },
    {
      title: "A call, if it’s urgent",
      text: "Sending this message doesn’t book a meeting. To set one up, book a call directly.",
    },
  ],
  bookCta: ctaLabel.en,
  homeCta: "Back to home",
} as const satisfies SiteContent["thanks"];
