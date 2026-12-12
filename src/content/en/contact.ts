import type { SiteContent } from "../types";

/** THE CONTACT PAGE IN ENGLISH (29/11/2026): the same substance as the French page. */
export const contact = {
  metaTitle: "Contact · Book a free 30-minute call · Synode Agency",
  metaDescription: "A 30-minute video call to understand your needs and see whether we can help. Free, with no commitment.",

  hero: {
    lignes: ["Let’s talk about", "*your project.*"],
    text: "A 30-minute video call to understand your needs and see whether we can help. Free, with no commitment.",
    faits: [
      { titre: "30-minute video call", detail: "By appointment." },
      { titre: "Free, with no commitment", detail: "You owe us nothing." },
      { titre: "In French or English", detail: "With both founders." },
    ],
  },

  booking: {
    title: "Book a 30-minute call",
    bandeau: "Discovery call · 30 min",
    visio: "Video · Google Meet",
    openLabel: "Book an appointment",
    loading: "Loading the calendar…",
    reduire: "Collapse",
    agrandir: "Expand",
    chargementCreneaux: "Finding appointment times…",
    moisPrecedent: "Previous month",
    moisSuivant: "Next month",
    aucunJour: "No appointment times this month",
    voirMoisSuivant: "See next month",
    fuseau: "Time zone",
    a: "at",
    changer: "Choose another time",
    votreCreneau: "Your appointment",
    chargementFormulaire: "Loading the form…",
    closedTitle: "Choose your appointment",
    closedText: "A free first call, by appointment. A project only starts once a written scope has been agreed.",
    closedNote: "The calendar and bookings are handled by Cal.com. Its form only loads when you ask for it, and may then use its own cookies.",
    closedNoteLink: "Learn more",
    direct: "Open on Cal.com",
    projetLabel: "Your project",
  },

  write: {
    lignes: ["Prefer to", "*write?*"],
    text: "Describe your project in a few lines and we’ll reply by email. One concrete example beats a general description.",
    rgpd: "Your details are used only to handle your request and are kept for 12 months after the last exchange. Data controllers: Antonino Lo Bianco and Killian Schoebben (Synode). No newsletter, no reselling.",
    rgpdLien: "How we handle your data",
  },

  next: {
    title: "What happens *next.*",
    phrase: "No sales pitch. Just a real conversation about your project.",
    items: [
      {
        titre: "We get to know your project.",
        texte: "Your business, your tools, what wastes your time and what you would like to build.",
      },
      {
        titre: "We give you a straight answer.",
        texte: "If we can help, we explain how. If not, we tell you just as clearly.",
      },
      {
        titre: "We propose a scope.",
        texte: "Free of charge, it sets out in writing what we propose, how, why, the timeline and the price, with the calculation. Then you decide, at your own pace.",
      },
    ],
  },

  form: {
    fields: {
      name: { label: "Name", placeholder: "Your name" },
      email: { label: "Email", placeholder: "you@company.com" },
      need: {
        label: "Your message",
        placeholder: "For example: we write our quotes in Excel, then retype them into our invoicing tool…",
        hint: "One concrete example beats a general description.",
      },
    },
    pied: "We reply by email, in French or English.",
    submit: "Send my message",
    sending: "Sending…",
    privacyNote: "Your details are used only to handle your request and are kept for 12 months after the last exchange. Data controllers: Antonino Lo Bianco and Killian Schoebben (Synode). No newsletter, no reselling.",
    privacyLink: "How we handle your data",
    errors: {
      name: "Please enter your name.",
      email: "Please enter an email address.",
      emailInvalid: "That email address looks wrong.",
      need: "Tell us what you need in a few words (10 characters minimum).",
      tooLong: "This field is too long.",
      rateLimited: "You have just sent a request. Give it a moment before trying again.",
      server: "We couldn’t save your request. Your text is still here, so please try again in a moment.",
      notConfigured:
        "Sending messages isn’t switched on yet in this version of the site. Your text is still below; in the meantime, email us directly at contact@synode-agency.com.",
    },
  },
} as const satisfies SiteContent["contact"];
