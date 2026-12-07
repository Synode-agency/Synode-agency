import type { ServicePageContent } from "../../service-page-types";

/** THE “WEBSITES & MOBILE APPS” PAGE (`/en/services/web`), the English version of `fr/service-pages/web.ts`. */
export const web = {
  key: "web",
  metaTitle: "Website and mobile app development in Brussels · Synode Agency",
  metaDescription:
    "Website and iPhone and Android app development in Brussels: polished, fast and connected to your tools. Free 30-min call.",
  hero: {
    ariane: { libelle: "Breadcrumb", services: "Services", nom: "Websites & mobile apps" },
    lignes: [["Websites and", "mobile apps"], ["*that reflect you.*"]],
    texte: "Polished websites and iPhone and Android apps, designed for your customers and built to last.",
    photo: "/images/services/service-web.webp",
    focus: "64% 45%",
    fond: {
      ordinateur: "/images/services/hero-web-vitre-ordinateur.webp",
      telephone: "/images/services/hero-web-vitre-telephone.webp",
      cadrage: { ordinateur: "70% 50%", telephone: "60% 75%" },
      zoneSujet: { ordinateur: "26% 32% at 80% 50%", telephone: "60% 26% at 62% 72%" },
    },
  },
  sections: [
    {
      type: "liste",
      id: "what-we-create",
      titre: {
        prefix: "We create",
        rotating: ["brochure websites.", "client areas.", "mobile apps.", "booking websites."],
        full: "We create brochure websites, client areas, mobile apps and booking websites.",
        fullEnd: "brochure websites, client areas, mobile apps and booking websites.",
      },
      etiquette: "What we create",
      lignes: [
        {
          titre: "Brochure websites",
          texte: "What you do, explained clearly, with an easy way to get in touch.",
          pour: ["For", "freelancers and service companies"],
        },
        {
          titre: "Online shops",
          texte: "Your products online, with payment, stock and delivery.",
          pour: ["For", "shops and brands that sell online"],
        },
        {
          titre: "Online booking and payment",
          texte: "Appointments, bookings or sales, without back-and-forth emails.",
          pour: ["For", "shops, practices and service providers"],
        },
        {
          titre: "Client areas",
          texte: "Documents, orders and tracking, accessible to each client.",
          pour: ["For", "companies that work with clients over the long term"],
        },
        {
          titre: "Apps for your customers",
          texte: "Orders, bookings, loyalty, tracking: your service in their pocket.",
          pour: ["For", "brands and services people use often"],
        },
        {
          titre: "Apps for your teams",
          texte: "Jobs, photos, signatures and reports in the field, even offline.",
          pour: ["For", "teams that work away from the office"],
        },
      ],
      note: "Always included: French and English, fast loading, accessibility, GDPR, visitor analytics and, for iPhone and Android apps, publishing on the app stores.",
      exemples: {
        titre: "Examples",
        tout: "All our work",
        items: [
          {
            nom: "Our client websites",
            categorie: "Websites",
            texte: "Bâtisseurs d’Espoir, BEHYBRID Run Club, Baert Antiquités and Group Cleaning & Services: a non-profit, a community, a shop and a company.",
            lien: "See our client websites",
            cible: "sites",
          },
        ],
      },
    },
    {
      type: "revele",
      id: "first-impression",
      taille: "xl",
      centre: true,
      texte:
        "A website or an app is often your customers’ first impression of you. We design them to be *understood* in seconds and *used* without effort, and to *work* for you, day and night.",
    },
    {
      type: "changement",
      id: "what-it-changes",
      titre: {
        prefix: "The difference it makes",
        rotating: ["for your customers.", "for your team.", "for your image."],
        full: "The difference it makes for your customers, for your team and for your image.",
        fullEnd: "for your customers, for your team and for your image.",
      },
      cases: [
        {
          titre: "More *enquiries.*",
          texte: "A clear journey, short forms and a quick reply make it easier for your visitors to take action.",
        },
        {
          titre: "Less *admin.*",
          texte: "Bookings, payments and documents are handled online instead of arriving by phone and email.",
        },
        {
          titre: "Information *in the right place.*",
          texte: "Every enquiry, order or sign-up goes straight into your tools, with no re-keying.",
        },
        {
          titre: "A *first-rate* image.",
          texte: "A polished website or app builds trust before the very first call.",
        },
      ],
    },
  ],
  nuit: [
    {
      type: "refonte",
      id: "redesign",
      etiquette: "Redesign",
      titre: "Your website or app *no longer reflects you?*",
      texte:
        "We rebuild it without losing what works: your old links are redirected and your users keep their accounts.",
      garde: {
        etiquette: "What we keep",
        lignes: ["Your content that works", "Your Google ranking", "Your users’ accounts"],
      },
      change: {
        etiquette: "What we change",
        lignes: ["The design", "The speed", "Your visitors’ journey", "The connections to your tools"],
      },
    },
    {
      type: "etapes",
      id: "method",
      titre: "From idea *to launch.*",
      phrase: "You approve each step before we move on to the next.",
      etapes: [
        { titre: "Scoping", texte: "Paid, then deducted from the project: your goals, your users and the pages or screens, set out in writing along with the price." },
        { titre: "Mockups", texte: "You see each screen before development and approve it." },
        { titre: "Development", texte: "The website or app takes shape, and you test it as we go." },
        { titre: "Launch", texte: "Website go-live or publishing on the app stores, redirects and handover." },
        { titre: "Ongoing support", texte: "Updates through a maintenance subscription; each new page or feature gets its own quote." },
      ],
    },
  ],
  appel: {
    titreAvant: "What website or app do you want to",
    accent: "launch",
    titreApres: "?",
    texte:
      "A new website, a redesign or an app: describe your project in one sentence, and on a 30-minute call we’ll tell you how we’d go about it.",
  },
  faq: {
    title: "Common questions",
    accent: "Common",
    more: "Any other questions?",
    items: [
      {
        q: "How long does it take to build a website or an app?",
        a: "It depends on the number of pages or screens, the features and the content available. The timeline is set in writing before we start.",
      },
      {
        q: "Do we need separate apps for iPhone and Android?",
        a: "No. We build a single codebase for both, which lowers the cost and makes updates easier.",
      },
      {
        q: "How much does it cost to publish on the app stores?",
        a: "Apple charges an annual fee of about €100 and Google a one-off payment of about €25. The account is in your name, and we take care of publishing.",
      },
      {
        q: "Will my website show up on Google as soon as it goes live?",
        a: "It’s built to be search-engine friendly, but visibility builds over time, through useful content that’s regularly updated.",
      },
      {
        q: "Who takes care of hosting and updates?",
        a: "Updates are covered by a monthly maintenance subscription, priced upfront in the quote. Hosting is a separate subscription: we manage it for you, or work with your current host.",
      },
    ],
  },
} as const satisfies ServicePageContent;
