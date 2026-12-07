import type { ServicePageContent } from "../../service-page-types";

/** THE “SOFTWARE DEVELOPMENT” PAGE (`/en/services/software`), the English version of `fr/service-pages/logiciel.ts`. */
export const software = {
  key: "software",
  metaTitle: "Software development in Brussels · Synode Agency",
  metaDescription:
    "Whether it’s an internal tool, a client portal or a SaaS platform, Synode builds the software you have in mind: robust, secure and made to last. Free 30-min call.",
  hero: {
    ariane: { libelle: "Breadcrumb", services: "Services", nom: "Software development" },
    lignes: [["Software designed"], ["for *the people who use it.*"]],
    texte:
      "Internal tools, portals and SaaS platforms for your team, your clients or a whole market. We build the software you have in mind: robust, secure and made to last.",
    photo: "/images/services/service-logiciel.webp",
    focus: "60% 50%",
    fond: {
      ordinateur: "/images/services/hero-logiciel-blocs-ordinateur.webp",
      telephone: "/images/services/hero-logiciel-blocs-telephone.webp",
      cadrage: { ordinateur: "70% 55%", telephone: "55% 75%" },
      zoneSujet: { ordinateur: "26% 44% at 79% 57%", telephone: "60% 32% at 55% 72%" },
    },
  },
  sections: [
    {
      type: "liste",
      id: "what-we-build",
      titre: {
        prefix: "We build",
        rotating: ["SaaS platforms.", "internal tools.", "client portals.", "MVPs."],
        full: "We build SaaS platforms, internal tools, client portals and MVPs.",
        fullEnd: "SaaS platforms, internal tools, client portals and MVPs.",
      },
      etiquette: "What we build",
      lignes: [
        {
          titre: "SaaS platforms",
          texte:
            "Software you sell to your own customers by subscription: accounts, payments, an admin area and a separate space for each customer.",
          pour: ["For", "founders and companies launching a product"],
        },
        {
          titre: "Business web applications",
          texte:
            "The software that replaces your Excel files, your emails and your patched-together tools, built around the way you work.",
          pour: ["For", "companies and freelancers"],
        },
        {
          titre: "Desktop software",
          texte: "Software installed on your team’s computers, which works even offline and connects to your other tools.",
          pour: ["For", "companies that work on computers every day"],
        },
        {
          titre: "Internal tools and back office",
          texte:
            "Scheduling, field jobs, stock, quotes, invoicing: one tool for your team, with the right access for everyone.",
          pour: ["For", "teams from a few people to several hundred"],
        },
        {
          titre: "Client portals",
          texte: "An online space where your clients track their cases, upload their documents and find their invoices.",
          pour: ["For", "service companies and freelancers"],
        },
        {
          titre: "MVPs",
          texte: "A solid first version of your idea, tested by real users and designed to grow from there.",
          pour: ["For", "founders and startups"],
        },
        {
          titre: "Taking over existing software",
          texte: "Your tool was built by someone who is no longer around. We take it over, stabilise it and keep it evolving.",
          pour: ["For", "those who don’t want to start from scratch"],
        },
      ],
      exemples: {
        titre: "Examples",
        tout: "All our work",
        items: [
          {
            nom: "Coory",
            categorie: "Platform · Coach workspace",
            texte: "The platform we’re building for GLB Coaching: athletes, programmes, calendar and payments, in one place.",
            lien: "Read the Coory case study",
            cible: "coory",
          },
          {
            nom: "Nexus",
            categorie: "Our in-house tool · B2B prospecting",
            texte: "Our own prospecting software, built around the way we work, from finding companies to the first contact.",
            lien: "Read the Nexus case study",
            cible: "nexus",
          },
        ],
      },
    },
    {
      type: "conseil",
      id: "our-advice",
      texte:
        "Custom software is an investment. For invoicing, scheduling or email marketing, an *off-the-shelf tool* often does the job. If your tools don’t talk to each other, an *integration* is sometimes enough. *Custom software* makes sense when your way of working is unique to you, and a *SaaS platform* when you want to sell your software to others. We’ll tell you which on the very first call.",
      etiquette: "Our advice, based on your needs",
      conseils: [
        { besoin: "Invoicing, scheduling, email marketing", reponse: "An off-the-shelf tool" },
        { besoin: "Tools that don’t talk to each other", reponse: "An integration" },
        { besoin: "A way of working unique to you", reponse: "Custom software" },
        { besoin: "A product to sell on subscription", reponse: "A SaaS platform" },
      ],
    },
  ],
  nuit: [
    {
      type: "compris",
      id: "included",
      titre: "What’s included *in every build.*",
      items: [
        {
          titre: "Access tailored to each person",
          texte:
            "An employee, a manager and a client don’t see the same information. You decide who can view, edit or delete what.",
        },
        { titre: "Automatic backups", texte: "Your data is copied every day. If something goes wrong, it can be restored." },
        { titre: "Change history", texte: "You know who changed what, and when. A mistake is easy to find and fix." },
        { titre: "Secure sign-in", texte: "Protected passwords, two-factor authentication if needed and encrypted communications." },
        { titre: "Tests before every update", texte: "A new version doesn’t break what already worked." },
        { titre: "Clear, documented code", texte: "Another developer can take over your software without relearning everything." },
      ],
      apres:
        "Once the project is paid for, the code *belongs to you.* If you ever change providers, you take everything with you: the code, the data and the documentation.",
    },
    {
      type: "etapes",
      id: "how-it-works",
      titre: "How we run *a software project.*",
      phrase: "You always know where your software stands, and nothing is developed without your approval.",
      etapes: [
        {
          titre: "Scoping",
          texte: "Paid, then deducted from the project: we get to know your business and, together, set out in writing what the software must do, how long it will take and what it will cost.",
        },
        { titre: "Mockups", texte: "You see the screens before development and approve them with your team." },
        { titre: "Development", texte: "We move forward in stages and you test each part as we go, on your real cases." },
        { titre: "Go-live", texte: "We install the software, import your data and train the people who will use it." },
        { titre: "Ongoing development", texte: "The software grows with you: maintenance and updates by subscription, new features on a quote." },
      ],
    },
  ],
  appel: {
    titreAvant: "What software would you like to",
    accent: "build",
    titreApres: "?",
    texte:
      "A tool for your team, a portal for your clients or a platform to sell: describe it in one sentence, and on a 30-minute call we’ll tell you where to start.",
  },
  faq: {
    title: "Common questions",
    accent: "Common",
    more: "Any other questions?",
    items: [
      {
        q: "Does the code belong to us?",
        a: "Yes, once the project is paid for. The code, the data and the documentation belong to you. You can change providers without starting from scratch.",
      },
      {
        q: "How much does custom software cost?",
        a: "It depends on the size of the project. Before any development starts, the written scope, paid and then deducted from the project, sets out what we build, how long it takes and what it costs.",
      },
      {
        q: "Can we start small?",
        a: "Yes. We can start with a first version limited to the essentials, then add features once the tool has been adopted.",
      },
      {
        q: "Can you take over software built by someone else?",
        a: "Yes. We first analyse the existing code and tell you honestly whether it’s better to keep developing it or to start again on solid foundations.",
      },
      {
        q: "Is there funding available for software?",
        a: "Depending on your region and your project, public digitalisation grants may cover part of the cost. We tell you which ones to look into during scoping.",
      },
      {
        q: "What happens after delivery?",
        a: "Maintenance and security updates are covered by a monthly subscription, priced upfront in the quote. Each new feature gets its own quote.",
      },
    ],
  },
} as const satisfies ServicePageContent;
