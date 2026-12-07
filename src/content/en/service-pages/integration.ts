import type { ServicePageContent } from "../../service-page-types";

/**
 * THE “INTEGRATION & CONNECTED SYSTEMS” PAGE (`/en/services/integration`),
 * the English version of `fr/service-pages/integration.ts`.
 *
 * ⚠ The tools in the two rows (`outils`) must be confirmed by Synode: keep
 * only the ones actually integrated.
 */
export const integration = {
  key: "connect",
  metaTitle: "Software integration, APIs and Peppol in Brussels · Synode Agency",
  metaDescription:
    "Synode connects HubSpot, Teamleader, Odoo, Exact, Yuki or Shopify so information entered once is right everywhere, and links your invoicing to Peppol.",
  hero: {
    ariane: { libelle: "Breadcrumb", services: "Services", nom: "Integration & connected systems" },
    lignes: [["Software integration:"], ["tools that *finally talk*", "*to each other.*"]],
    texte:
      "CRM, accounting, online shop, calendar: we connect your software so that information entered once is correct everywhere, with no re-keying or exports.",
    photo: "/images/services/service-integration.webp",
    focus: "50% 50%",
    fond: {
      ordinateur: "/images/services/hero-integration-fibres-ordinateur.webp",
      telephone: "/images/services/hero-integration-fibres-telephone.webp",
      cadrage: { ordinateur: "70% 55%", telephone: "55% 75%" },
      zoneSujet: { ordinateur: "24% 38% at 79% 53%", telephone: "60% 30% at 55% 74%" },
    },
  },
  sections: [
    {
      type: "liste",
      id: "what-we-connect",
      titre: {
        prefix: "We connect your",
        rotating: ["CRM.", "accounting.", "online shop.", "calendar."],
        full: "We connect your CRM, accounting, online shop and calendar.",
        fullEnd: "CRM, accounting, online shop and calendar.",
      },
      etiquette: "What we connect",
      lignes: [
        {
          titre: "CRM and sales",
          texte: "Contacts, enquiries and opportunities land in your CRM on their own, with no copy-pasting.",
          pour: ["For example", "HubSpot, Pipedrive, Teamleader"],
        },
        {
          titre: "Invoicing and accounting",
          texte: "Quotes, invoices and payments synced with your accounting, with no double entry.",
          pour: ["For example", "Odoo, Exact Online, Yuki"],
        },
        {
          titre: "Shop and payments",
          texte: "Orders, stock and payments up to date everywhere, from the website to the invoice.",
          pour: ["For example", "Shopify, WooCommerce, Stripe, Mollie"],
        },
        {
          titre: "Calendar, email and documents",
          texte: "Appointments, emails and files stored in the right place and shared with the right people.",
          pour: ["For example", "Google Workspace, Microsoft 365"],
        },
        {
          titre: "Software with no connector",
          texte: "When a tool offers no standard connection, we build the missing bridge.",
          pour: ["For example", "industry-specific software, an internal database"],
        },
      ],
    },
    {
      type: "revele",
      id: "one-system",
      taille: "l",
      texte:
        "Every company works with several pieces of software: a CRM, an accounting package, a shop, a calendar, sometimes an industry-specific tool. Our job is to make them *work together,* so that information flows on its own, to the right place at the right time, and your tools form *a single system* instead of each holding a piece of your data.",
    },
    {
      type: "peppol",
      id: "peppol",
      surtitre: "Mandatory in Belgium since 1 January 2026",
      titre: "E-invoicing *with Peppol.*",
      texte:
        "For invoices between Belgian companies, a PDF is no longer enough: they must be sent and received in a structured format through the Peppol network. We connect your invoicing and your accounting to Peppol, without changing the way you work.",
      etiquette: "What we set up",
      lignes: [
        "Sending and receiving your invoices through Peppol, from your current tools",
        "Automatic sync with your accounting",
        "Checking incoming invoices before payment",
        "The groundwork for e-reporting, planned for 2028",
      ],
    },
    {
      type: "flux",
      id: "flows",
      titre: "Flows that *hold up over time.*",
      texte:
        "Connecting two tools takes an hour. Making sure it still works a year from now, with errors handled and duplicates avoided, is our job.",
      blocs: [
        {
          titre: "An enquiry that moves on its own",
          chaine: "Website form → CRM record → assigned to the right person → reply tracked",
          texte: "No more enquiries lost in an inbox: each one is recorded, assigned and followed up until it’s answered.",
        },
        {
          titre: "Every new client, fully onboarded",
          chaine: "Contract signed → file created → documents requested → team notified",
          texte: "Every new client follows the same path, whoever is looking after them.",
        },
        {
          titre: "Invoices chased at the right time",
          chaine: "Invoice issued → follow-up with a payment link → alert if a call is needed",
          texte: "Follow-ups go out on their own, and your team only steps in when it’s really needed.",
        },
      ],
    },
  ],
  nuit: [
    {
      type: "outils",
      id: "tools",
      titre: {
        prefix: "Your tools,",
        rotating: ["connected.", "in sync.", "documented."],
        full: "Your tools, connected, in sync and documented.",
        fullEnd: "connected, in sync and documented.",
      },
      libelle: "Tools we connect",
      rangees: [
        ["HubSpot", "Pipedrive", "Teamleader", "Odoo", "Exact Online", "Yuki", "Stripe", "Mollie", "Shopify", "WooCommerce"],
        ["Google Workspace", "Microsoft 365", "Outlook", "Gmail", "Notion", "Airtable", "Slack", "Calendly", "Excel", "Your website"],
      ],
    },
    {
      type: "etapes",
      id: "our-approach",
      titre: "How we run *an integration.*",
      phrase: "Before we connect anything, we work out what flows through your business, and why.",
      etapes: [
        { titre: "Scoping", texte: "Paid, then deducted from the project: we list your software, what each one holds and what your team copies over by hand." },
        { titre: "Flow mapping", texte: "For each piece of data, we decide which tool is the source of truth and the path the data must follow." },
        {
          titre: "Connection and testing",
          texte: "We connect your tools and test each flow on your real data, including the tricky cases.",
        },
        { titre: "Go-live", texte: "Flows are switched on one by one, then monitored over time." },
      ],
    },
  ],
  appel: {
    titreAvant: "Which tools need",
    accent: "connecting",
    titreApres: "?",
    texte:
      "List your software and what you copy over by hand today. On a 30-minute call, we’ll tell you what can flow on its own.",
  },
  faq: {
    title: "Common questions",
    accent: "Common",
    more: "Any other questions?",
    items: [
      {
        q: "Is our invoicing software ready for Peppol?",
        a: "Not always. We check what your tool supports, then connect it to Peppol or recommend the simplest solution.",
      },
      {
        q: "Will our business be interrupted during setup?",
        a: "No. Each flow is tested separately, then switched on when it’s ready. Your team keeps working as usual.",
      },
      {
        q: "How long does an integration take?",
        a: "It depends on the number of tools and the quality of the data. The timeline is set in writing at the end of scoping.",
      },
      {
        q: "Who looks after the connections over time?",
        a: "Software vendors keep updating their tools. A maintenance subscription, priced upfront in the quote, keeps your connections up to date.",
      },
    ],
  },
} as const satisfies ServicePageContent;
