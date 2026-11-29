import type { ServicePageContent } from "../../service-page-types";

/** THE “ARTIFICIAL INTELLIGENCE & AUTOMATION” PAGE (`/en/services/ai`), the English version of `fr/service-pages/ia.ts`. */
export const ai = {
  key: "ai",
  metaTitle: "Artificial intelligence and automation · Synode",
  metaDescription:
    "AI agents connected to your tools and documents, tested on your real files: you decide what they can do on their own. Free 30-min call.",
  hero: {
    ariane: { libelle: "Breadcrumb", services: "Services", nom: "Artificial intelligence & automation" },
    lignes: ["AI put to work", "on *your real files.*"],
    texte:
      "AI agents connected to your tools and your documents. They prepare, sort and reply, and you decide what they can do on their own.",
    photo: "/images/services/service-ia.webp",
    focus: "42% 45%",
    fond: {
      ordinateur: "/images/services/hero-ia-lumiere-ordinateur.webp",
      telephone: "/images/services/hero-ia-lumiere-telephone.webp",
      cadrage: { ordinateur: "70% 45%", telephone: "55% 75%" },
      zoneSujet: { ordinateur: "36% 42% at 72% 50%", telephone: "70% 28% at 55% 78%" },
    },
  },
  sections: [
    {
      type: "liste",
      id: "what-we-set-up",
      titre: {
        prefix: "We set up",
        rotating: ["AI agents.", "automations.", "internal assistants."],
        full: "We set up AI agents, automations and internal assistants.",
        fullEnd: "AI agents, automations and internal assistants.",
      },
      etiquette: "What we set up",
      lignes: [
        {
          titre: "AI agents",
          texte:
            "They carry out a task from start to finish in your tools, and hand control back to you when a decision is yours to make.",
          pour: ["For", "teams swamped by repetitive tasks"],
        },
        {
          titre: "Smart automations",
          texte: "Chains of tasks where AI makes the simple decisions and leaves the others to you.",
          pour: ["For", "companies and freelancers"],
        },
        {
          titre: "Internal assistants",
          texte: "They answer your team’s questions using your own information.",
          pour: ["For", "teams that lose time searching"],
        },
        {
          titre: "Analyses and reports",
          texte: "AI gathers your figures and writes the summaries you still prepare by hand.",
          pour: ["For", "executives and managers"],
        },
        {
          titre: "Training your teams",
          texte: "Learning to use AI day to day, on your own cases, with no risk to your data.",
          pour: ["For", "every team that wants to get started"],
        },
      ],
    },
    {
      type: "onglets",
      id: "use-cases",
      titre: {
        prefix: "AI agents that",
        rotating: ["prepare your quotes.", "answer your customers.", "know your documents.", "process your invoices."],
        full: "AI agents that prepare your quotes, answer your customers, know your documents and process your invoices.",
        fullEnd: "prepare your quotes, answer your customers, know your documents and process your invoices.",
      },
      texte:
        "Not gadgets: agents that work inside your tools, on tasks that matter to your business. Click a case to see what it involves.",
      libelle: "Use cases",
      etiquettes: { savoirFaire: "What takes real expertise", exemple: "For example" },
      cas: [
        {
          onglet: "Quotes from incomplete requests",
          description:
            "Requests come in by email or through a form, with a plan, photos or three lines of text. The agent reads them, finds the client in your CRM, applies your price list and margins, and prepares a detailed quote. If information is missing, it drafts the question to ask the client.",
          savoirFaire:
            "Connecting the agent to your prices, your stock and your past quotes, teaching it your calculation rules, then testing its quotes on your real files before trusting it.",
          exemple: "A complete quote ready to review, instead of half a day of calculations.",
        },
        {
          onglet: "Customer service connected to your systems",
          description:
            "Where’s my order? When is the technician coming? Why this amount on my invoice? The agent answers in French, Dutch or English using the real data in your tools, checks the customer’s identity before discussing their file and passes tricky cases to the right person, with a summary.",
          savoirFaire:
            "A wrong answer in front of a customer is costly. You have to limit what the agent is allowed to say, measure the quality of its answers and correct its behaviour over time.",
          exemple: "Repetitive questions handled around the clock, while your team keeps the conversations that matter.",
        },
        {
          onglet: "An assistant across all your documentation",
          description:
            "Procedures, contracts, technical sheets, past exchanges: thousands of documents spread across several tools. The assistant answers by citing its sources, updates itself when a document changes and says clearly when it doesn’t know.",
          savoirFaire:
            "Everyone must only see what they’re allowed to see: an HR employee, a salesperson and a subcontractor don’t have the same access. That’s what separates a prototype from a tool you can roll out.",
          exemple: "A sourced answer in seconds, with no information leaking between departments.",
        },
        {
          onglet: "Incoming invoices and documents",
          description:
            "Supplier invoices, purchase orders, contracts, scanned forms: the agent reads each document, extracts the information, checks it against the order and the delivery, then records it in your accounting.",
          savoirFaire:
            "Different formats, poor-quality scans, duplicates, amounts that don’t match: the agent must spot anomalies and set doubtful cases aside for a human check.",
          exemple: "No more re-keying, and every discrepancy caught before payment.",
        },
      ],
    },
    {
      type: "controle",
      id: "control",
      titre: "You’re the one who *sets the rule.*",
      phrase: "For each task, you choose how far the AI can go. You can change this setting at any time.",
      libelle: "How far the AI can go",
      options: [
        {
          bouton: "You approve everything",
          texte: "The AI prepares, you review and approve each action before it goes out. Ideal to get started.",
        },
        {
          bouton: "Only what’s sensitive",
          texte:
            "The AI acts on its own on simple tasks. Anything involving a customer, an amount or sensitive data waits for your approval.",
        },
        {
          bouton: "The AI handles it",
          texte: "The AI acts on its own on well-mastered tasks. Every action is logged and can be reviewed at any time.",
        },
      ],
      depart: 1,
    },
  ],
  nuit: [
    {
      type: "etapes",
      id: "getting-started",
      titre: "How we start *an AI project.*",
      phrase: "We start small, on a specific case, and measure the result before going further.",
      etapes: [
        {
          titre: "Diagnosis",
          texte: "We analyse your processes and your data to spot the tasks where AI will really make a difference.",
        },
        { titre: "Prototype", texte: "A first agent on a specific case, to measure its reliability before going further." },
        { titre: "Integration", texte: "We connect it to your tools, with access rights, approval rules and alerts." },
        { titre: "Follow-up", texte: "We measure the quality of the results over time and improve the agent." },
      ],
      note: "Your data is scattered across files, emails and several tools? That’s often the real first step, and we take care of it too.",
    },
    {
      type: "refus",
      id: "what-we-wont-do",
      titre: "What we *won’t do.*",
      texte: "That’s also why every project starts with written scoping.",
      lignes: [
        "Connect an AI to all your data without limiting its access.",
        "Promise you it never makes mistakes.",
        "Add AI where a simple rule is enough.",
      ],
    },
  ],
  appel: {
    titreAvant: "What do you want to",
    accent: "automate",
    titreApres: "?",
    texte:
      "Quotes, reminders, replies, documents to sort: describe the task in one sentence and in 30 minutes we’ll tell you whether AI can really help.",
  },
  faq: {
    title: "Common questions",
    accent: "Common",
    more: "Another question?",
    items: [
      {
        q: "Does our data need to be perfectly organised to start?",
        a: "No. The diagnosis shows what can be used as it is and what needs organising first. That’s often where we start.",
      },
      {
        q: "Is our data used to train the AI?",
        a: "No. We use business plans whose terms exclude training on your data, and we confirm it in writing in the scoping.",
      },
      {
        q: "Which AI models do you use?",
        a: "We choose the model based on the task, the language and your confidentiality requirements, and we can switch if a better one comes along.",
      },
      {
        q: "How much does AI cost day to day?",
        a: "AI usage costs are listed separately from development in the quote. You know in advance what each month of operation costs.",
      },
    ],
  },
} as const satisfies ServicePageContent;
