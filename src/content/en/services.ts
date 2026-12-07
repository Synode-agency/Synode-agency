import type { SiteContent } from "../types";

/* The Services page, redone on 27/11/2026 (see fr/services.ts). */
export const services = {
  metaTitle: "Services · Software, AI, integrations, websites · Synode Agency",
  metaDescription:
    "Custom software, AI and automation, integrations, websites and mobile apps: four services, from freelancers to large companies.",

  hero: {
    /* « | » : a line break on phones only, a space on desktop (see
       fr/home.ts). */
    title: "Four services|to move\nyour|business forward.",
    accents: ["forward"],
    subtitle:
      "For companies and freelancers alike, we build what’s missing, connect what already exists and add AI when it genuinely helps.",
    tilesLabel: "The four services",
  },

  approach: {
    label: "Our approach",
    text: "Whether you’re a company or a freelancer, you have your own tools, data and rules. We don’t sell off-the-shelf solutions: we build custom software, connect what already exists and add artificial intelligence only when it genuinely helps.",
    accents: ["software", "artificial", "intelligence"],
  },

  list: {
    etiquette: "Our services",
    prefix: "Four services to",
    rotating: ["build.", "automate.", "connect.", "launch."],
    full: "Four services to build, automate, connect and launch.",
    fullEnd: "build, automate, connect and launch.",
    button: "Explore this service",
  },

  items: [
    {
      key: "software",
      name: ["Software", "development"],
      line: "Desktop, web and SaaS software",
      image: "/images/services/service-logiciel.webp",
      heading: ["Software built for ", "the people who use it."],
      sentence:
        "For your team, your clients or an entire market, we build the desktop software, web app or SaaS platform you have in mind, solid and secure.",
      deliverables: [
        "Desktop software, web apps, SaaS platforms",
        "Internal tools, client portals, MVPs",
        "Accounts, role-based access, backups, change history",
      ],
    },
    {
      key: "ai",
      name: ["Artificial intelligence", "& automation"],
      line: "Automations, AI agents",
      image: "/images/services/service-ia.webp",
      heading: ["AI at work on ", "your real files."],
      sentence:
        "We automate repetitive tasks and put AI to work on your tools and documents, saving you time without exposing your data or your clients.",
      deliverables: [
        "Repetitive tasks automated: follow-ups, quotes, data entry",
        "AI agents that sort, draft, reply and act in your tools",
        "Limited access, human approval at the level you choose, tested on your real cases",
      ],
    },
    {
      key: "connect",
      name: ["Integration &", "connected systems"],
      line: "CRM, ERP, invoicing, APIs",
      image: "/images/services/service-integration.webp",
      heading: ["Tools that finally ", "talk to each other."],
      sentence:
        "CRM, accounting, online shop, calendar: we connect your tools so your data is accurate everywhere, with no double entry.",
      deliverables: [
        "API, CRM, ERP and invoicing links",
        "Duplicates and errors handled, alerts when a flow gets stuck",
        "Every flow documented",
      ],
    },
    {
      key: "web",
      name: ["Websites &", "mobile apps"],
      line: "Websites, iPhone and Android",
      image: "/images/services/service-web.webp",
      heading: ["An online presence ", "that reflects you."],
      sentence: "Fast websites and iPhone and Android apps,\npolished and connected to your tools.",
      deliverables: [
        "Brochure websites, online shops, online booking and payments",
        "Client areas and admin dashboards",
        "iPhone and Android apps, published on the app stores",
        "Performance, accessibility, GDPR",
      ],
    },
  ],

  included: {
    title: "Included in",
    accent: "every project.",
    more: "Show details",
    less: "Hide details",
    text: "Software, AI, integrations, website or app: we don’t stop at delivery. You walk away with a project that is live, understood and documented.",
    items: [
      {
        title: "Installation",
        text: "Website launched, app published, software or AI agent up and running, with your data.",
        image: "/images/services/inclus-installation.webp",
        detail:
          "We handle the setup: hosting and domain name, publishing on the App Store and Google Play, setup on your servers or in the cloud. Supplier subscriptions are separate and shown in the quote.",
      },
      {
        title: "Training",
        text: "Depending on the project, your team learns to use it: app, software or AI agent.",
        image: "/images/services/inclus-formation.webp",
        detail:
          "We show your team how to use it day to day: editing the website’s content, using the app, the software or the AI agent. We use your own cases, so everyone can work independently.",
      },
      {
        title: "Documentation",
        text: "A clear guide to what was delivered: access, settings, procedures.",
        image: "/images/services/inclus-documentation.webp",
        detail:
          "You get a clear guide: access, settings, procedures and, for an integration, what flows between your tools. Your team, or another provider, can take over.",
      },
      {
        title: "Support",
        text: "After launch, we stay available for the handover period set out in the quote.",
        image: "/images/services/inclus-accompagnement.webp",
        detail:
          "After launch, we answer your questions, fix what needs fixing and fine-tune the settings, throughout the handover period set out in the quote.",
      },
    ],
    recurring: {
      before:
        "After delivery, maintenance (security updates, fixes, ongoing support) is covered by a ",
      accent: "monthly subscription",
      after: ", priced in the quote from the start. Supplier services (hosting, AI) are separate subscriptions, and each new feature gets its own quote.",
    },
  },

  pricing: {
    label: "How we price your project",
    title: {
      prefix: "How we price",
      rotating: ["your project.", "every step.", "with no surprises."],
      full: "How we price your project, every step, with no surprises.",
      fullEnd: "your project, every step, with no surprises.",
    },
    etapes: [
      { debut: "A first call,", cle: "free of charge.", description: "30 minutes to understand your business and what you’d like to improve." },
      { debut: "A written", cle: "scope.", description: "Paid, then deducted from the project: what we build, how long it takes, what it costs." },
      { debut: "A detailed", cle: "quote.", description: "The price of the project and of its maintenance. Supplier subscriptions are shown separately, from the start." },
    ],
  },

  appel: {
    titreAvant: "Which service",
    accent: "to start with",
    titreApres: "?",
    texte:
      "Whether it’s software, AI, tools to connect, a website or an app, describe your project in one sentence and we’ll help you choose on a 30-minute call.",
  },

  faq: {
    title: "Common questions",
    accent: "Common",
    more: "Any other questions?",
    items: [
      {
        q: "How long does a project take?",
        a: "It depends on the scope, the number of tools to connect, the availability of your data and the testing required. The schedule is set in writing before we start.",
      },
      {
        q: "Who pays for AI and hosting costs?",
        a: "You do. They are separate subscriptions, monthly or yearly depending on the supplier, and shown in the quote. We manage them for you, or you sign up directly with the providers.",
      },
      {
        q: "What happens to our data?",
        a: "Each tool only accesses the data it needs, every action is logged, and you choose which actions need your approval. Your data stays yours, hosted in Europe when required.",
      },
      {
        q: "What if the AI gets it wrong?",
        a: "You choose the level of control: approve every action, only sensitive ones, or let the AI handle it.",
      },
      {
        q: "Can the solution evolve?",
        a: "Yes. Each new feature gets its own quote, approved in writing before it’s built.",
      },
      {
        q: "Who do we sign with?",
        a: "Contracts and invoices are issued by Productions Associées ASBL (Smart), which hosts Synode’s activity in Belgium. Day to day, you work directly with us.",
      },
    ],
  },
} as const satisfies SiteContent["services"];
