import type { ServicePageContent } from "../../service-page-types";

/** THE “WEBSITES & MOBILE APPS” PAGE (`/en/services/web`), the English version of `fr/service-pages/web.ts`. */
export const web = {
  key: "web",
  metaTitle: "Websites and mobile apps · Synode",
  metaDescription:
    "Polished websites and iPhone and Android apps, designed for your customers and built to last. Free 30-min call.",
  hero: {
    ariane: { libelle: "Breadcrumb", services: "Services", nom: "Websites & mobile apps" },
    lignes: ["An online presence", "*that reflects you.*"],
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
        rotating: ["showcase websites.", "client areas.", "mobile apps.", "booking websites."],
        full: "We create showcase websites, client areas, mobile apps and booking websites.",
        fullEnd: "showcase websites, client areas, mobile apps and booking websites.",
      },
      etiquette: "What we create",
      lignes: [
        {
          titre: "Showcase websites",
          texte: "What you do, explained clearly, with an easy way to get in touch.",
          pour: ["For", "freelancers and service companies"],
        },
        {
          titre: "Online booking and payment",
          texte: "Appointments, bookings or sales, without back-and-forth emails.",
          pour: ["For", "shops, practices and service providers"],
        },
        {
          titre: "Client areas",
          texte: "Documents, orders and tracking, accessible to each client.",
          pour: ["For", "companies that follow their clients over time"],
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
      note: "Always included: several languages (FR, NL, EN), loading speed, accessibility, GDPR, visitor statistics, and for iPhone and Android apps, publishing on the stores.",
    },
    {
      type: "revele",
      id: "first-impression",
      taille: "xl",
      centre: true,
      texte:
        "A website or an app is often the first thing your customers see of you. We design them so they’re *understood* in seconds, *used* without effort and *working* for you, day and night.",
    },
    {
      type: "changement",
      id: "what-it-changes",
      titre: {
        prefix: "What it changes",
        rotating: ["for your customers.", "for your team.", "for your image."],
        full: "What it changes for your customers, for your team and for your image.",
        fullEnd: "for your customers, for your team and for your image.",
      },
      cases: [
        {
          titre: "More *requests.*",
          texte: "A clear path, short forms and a fast reply: your visitors take action more easily.",
        },
        {
          titre: "Less *admin.*",
          texte: "Bookings, payments and documents are handled online instead of arriving by phone and email.",
        },
        {
          titre: "Information *in the right place.*",
          texte: "Every request, order or sign-up goes straight into your tools, with no re-keying.",
        },
        {
          titre: "An image *that measures up.*",
          texte: "A polished website or app builds trust before the very first conversation.",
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
        "We rebuild it without losing what works: your old addresses are redirected and your users find their accounts.",
      garde: {
        etiquette: "What we keep",
        lignes: ["Your content that works", "Your place on Google", "Your users’ accounts"],
      },
      change: {
        etiquette: "What we change",
        lignes: ["The design", "The speed", "Your visitors’ journey", "The links with your tools"],
      },
    },
    {
      type: "etapes",
      id: "method",
      titre: "From the idea *to launch.*",
      phrase: "You approve each step before we move on to the next.",
      etapes: [
        { titre: "Scoping", texte: "Your goals, your users, the pages or the screens, set in writing with the price." },
        { titre: "Mockups", texte: "You see each screen before development and approve it." },
        { titre: "Development", texte: "The website or the app takes shape, and you test it as we go." },
        { titre: "Launch", texte: "Website go-live or publishing on the stores, redirects and handover." },
        { titre: "Follow-up", texte: "Updates, new pages or features, improvements based on real use." },
      ],
    },
  ],
  appel: {
    titreAvant: "What website or app do you want to",
    accent: "launch",
    titreApres: "?",
    texte:
      "A new website, a redesign or an app: describe your project in one sentence and in 30 minutes we’ll tell you how we’d go about it.",
  },
  faq: {
    title: "Common questions",
    accent: "Common",
    more: "Another question?",
    items: [
      {
        q: "How long does a website or an app take?",
        a: "It depends on the number of pages or screens, the features and the content available. The timeline is set in writing before we start.",
      },
      {
        q: "Do you need two apps for iPhone and Android?",
        a: "No. We build a single codebase for both, which lowers the cost and makes updates easier.",
      },
      {
        q: "How much does publishing on the stores cost?",
        a: "Apple charges an annual fee of about €100 and Google a one-off payment of about €25. The account is in your name, and we take care of publishing.",
      },
      {
        q: "Will my website show up on Google as soon as it goes live?",
        a: "It’s built to be well indexed, but visibility builds over time, with useful content that’s regularly updated.",
      },
      {
        q: "Who takes care of hosting and updates?",
        a: "We can handle it under a monthly subscription, priced in the quote, or work with your current host.",
      },
    ],
  },
} as const satisfies ServicePageContent;
