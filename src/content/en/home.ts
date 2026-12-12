import type { SiteContent } from "../types";

export const home = {
  metaTitle: "Synode Agency · Software development & AI agency in Brussels",
  metaDescription: "Custom software, AI agents, integrations and websites in Brussels, from freelancers to large companies. Free 30-min call.",

  hero: {
    /* « | » : a line break on phones only, a space on desktop (see
       fr/home.ts). */
    eyebrow: "Software development|& AI agency · Brussels",
    /* The 30/11/2026 title (see the French file). */
    title: "We build your|digital ecosystem.\nConnected, automated,|smart.",
    accents: ["ecosystem", "smart"],
    subtitle:
      "Synode, a software development & AI agency in Brussels, designs and builds software, websites and mobile apps. We integrate artificial intelligence, connect your systems and automate your processes to support your company’s growth.",
    emphasis: "software development & AI agency in Brussels",
  },

  proof: {
    logosLabel: "Clients who trust us",
    logos: [
      { src: "/clients/behybrid.png", alt: "BEHYBRID", width: 900, height: 90, display: 16 },
      { src: "/clients/betapro.png", alt: "BetaPro, construction and renovation", width: 198, height: 160, display: 48 },
      { src: "/clients/baert.png", alt: "Baert", width: 434, height: 88, display: 24 },
      { src: "/clients/picarle.png", alt: "Picarle Rénovation", width: 155, height: 160, display: 48 },
      { src: "/clients/group-cleaning.png", alt: "Group Cleaning & Services", width: 133, height: 160, display: 48 },
      { src: "/clients/glb-coaching.png", alt: "GLB Coaching", width: 437, height: 160, display: 32 },
      { src: "/clients/batisseurs-espoir.png", alt: "Bâtisseurs d’Espoir (non-profit)", width: 460, height: 160, display: 36 },
      { src: "/clients/meta-unic.png", alt: "Meta Unic Steel Works", width: 511, height: 395, display: 44 },
    ] as readonly { src: string; alt: string; width: number; height: number; display: number }[],
    rating: "",
    quote: { text: "", author: "" },
  },

  approach: {
    label: "Our approach",
    text: "Every company has its own ambitions, needs and way of working. From custom software development to websites and mobile apps, we design tools suited to your business, integrate artificial intelligence and connect your systems to simplify your processes and support your growth.",
    accents: ["software", "artificial", "intelligence"],
    photos: [
      { src: "/images/approche-equipe-bureau.jpg", alt: "Antonino and Killian, Synode’s two founders, working side by side at their screens" },
      { src: "/images/approche-equipe-debout.jpg", alt: "One of Synode’s founders walks the other through a diagram on screen" },
      { src: "/images/approche-tableau-blanc.jpg", alt: "Synode’s two founders at a whiteboard sketching out a project’s architecture" },
    ],
  },

  services: {
    /* À droite du titre, un simple mot, sans lien ni flèche (26/11/2026). */
    etiquette: "Our services",
    prefix: "Built for",
    rotating: ["businesses.", "freelancers."],
    full: "Built for businesses and freelancers.",
    fullEnd: "businesses and freelancers.",
    more: "Learn more",
    items: [
      {
        key: "software",
        title: "Software development",
        text: "Desktop, web and SaaS software",
        image: "/images/services/service-logiciel.webp",
        focus: "50% 55%",
      },
      {
        key: "ai",
        title: "Artificial intelligence & automation",
        text: "Automations, AI agents",
        image: "/images/services/service-ia.webp",
        focus: "55% 38%",
      },
      {
        key: "connect",
        title: "Integration & connected systems",
        text: "CRM, ERP, invoicing, APIs",
        image: "/images/services/service-integration.webp",
        focus: "62% 52%",
      },
      {
        key: "web",
        title: "Websites & mobile apps",
        text: "Websites, iPhone and Android",
        image: "/images/services/service-web.webp",
        focus: "45% 42%",
      },
    ] as const,
  },

  work: {
    prefix: "What we’ve",
    rotating: ["developed.", "connected.", "integrated.", "automated."],
    full: "What we’ve developed, connected, integrated and automated.",
    fullEnd: "developed, connected, integrated and automated.",
    link: "All our work",
  },

  methode: {
    label: "Our method",
    title: {
      prefix: "Let’s build what’s next,",
      rotating: ["together.", "for your business.", "step by step."],
      full: "Let’s build what’s next, together, for your business and step by step.",
      fullEnd: "together, for your business and step by step.",
    },
    etapes: [
      { debut: "A", cle: "30-min call.", description: "You tell us about your business and what you’d like to improve." },
      { debut: "A", cle: "written scope.", description: "Free of charge: what we propose, how, why, and the price worked out in detail." },
      { debut: "Delivery and", cle: "ongoing support.", description: "We set it up, train your team, then maintenance continues by subscription." },
    ],
  },

  /* The three texts are approved by the clients (29/11/2026): this is their
     English translation. A testimonial whose `valide` is false only shows
     locally: see the French content. */
  temoignages: {
    title: "What our clients say",
    accent: "clients",
    precedent: "Previous testimonial",
    suivant: "Next testimonial",
    items: [
      {
        texte:
          "Synode took the time to understand our trade before suggesting anything. Our quotes and our job sites are finally tracked in one place.",
        cle: "in one place",
        nom: "Salvatore B.",
        poste: "Entrepreneur",
        entreprise: "BetaPro",
        logo: { src: "/clients/betapro.png", width: 198, height: 160, hauteur: 36 },
        valide: true,
      },
      {
        texte:
          "From website to newsletter, everything is built for our members. Synode got the spirit of the club and turned it into simple tools we use every week.",
        cle: "the spirit of the club",
        nom: "Clara C.",
        poste: "Manager",
        entreprise: "BEHYBRID",
        logo: { src: "/clients/behybrid.png", width: 900, height: 90, hauteur: 13 },
        valide: true,
      },
      {
        texte:
          "For a non-profit like ours, every hour counts. Synode built our website in four languages, easy to keep up to date, without ever making things complicated.",
        cle: "every hour counts",
        nom: "Paolo L.",
        poste: "Founder",
        entreprise: "Bâtisseurs d’Espoir",
        logo: { src: "/clients/batisseurs-espoir.png", width: 460, height: 160, hauteur: 28 },
        valide: true,
      },
    ],
  },

  appel: {
    titreAvant: "What would you like to",
    accent: "build",
    titreApres: "?",
    texte:
      "Whether it’s software, a website, an app, an AI agent or tools that finally work together, describe your project in one sentence and we’ll talk it through on a 30-minute call.",
    label: "Your project in one sentence",
    attente: "Describe your project in one sentence",
    exemples: [
      "Software to manage our quotes",
      "A website that brings in clients",
      "An app for our members",
      "An AI agent that answers clients",
      "Connect our CRM to our invoicing",
      "Automate our follow-ups",
    ],
  },

  faq: {
    title: "Common questions",
    accent: "Common",
    more: "Any other questions?",
    items: [
      {
        q: "Do we have to replace the software we already use?",
        a: "No. We start with the tools you already use and connect them. We only replace what truly gets in the way.",
      },
      {
        q: "How much does it cost?",
        a: "The first call and scoping are free of charge. The scope tells you what we propose, how, why and at what price, with the full calculation. The quote then sets the price of the project and of its maintenance, by subscription. Supplier subscriptions (hosting, AI) are shown separately, and each new feature gets its own quote.",
      },
      {
        q: "How long does it take?",
        a: "It depends on the scope, the number of tools to connect, how available your data is and the testing needed. The schedule is agreed in writing before work starts.",
      },
      {
        q: "Do you build solutions without AI?",
        a: "Yes. We only add AI when it actually helps.",
      },
    ],
  },
} as const satisfies SiteContent["home"];
