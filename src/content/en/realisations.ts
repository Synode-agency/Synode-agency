import type { EtudeDeCas, PageRealisations } from "../realisations-types";

/**
 * THE WORK PAGES IN ENGLISH (28/11/2026): `/en/work` and the two case
 * studies, the same substance as the French pages. A passage between
 * asterisks is in colour.
 */
export const pageRealisations: PageRealisations = {
  meta: {
    title: "Work · Software, AI and websites · Synode Agency",
    description:
      "Software, artificial intelligence and websites: Nexus, Coory and the sites Synode has built for its clients in Brussels.",
  },
  hero: {
    lignes: ["Tools in production,", "built for *real use.*"],
    texte: "Software, artificial intelligence and websites: here is what we have built for our clients, starting with ourselves.",
  },
  libelles: {
    fait: "What we did:",
    statut: "Status:",
    voir: "Read the case study",
    ouvrirSite: "Open the website of",
    nouvelOnglet: "(new tab)",
  },
  projets: [
    {
      slug: "nexus",
      categorie: "Our in-house tool · B2B prospecting",
      nom: "Nexus",
      accroche: "Our prospecting, powered by AI.",
      description:
        "Our own prospecting software. It finds companies that match our solutions, gathers useful information, ranks them by relevance and drafts a first message. Every message is reviewed and approved by a person.",
      fait: "custom software, AI agent, integration of public sources",
      statut: "in production at Synode",
      note: "Nexus is the tool we use for our own prospecting: it is not for sale. What you see is a demo, with fictitious companies and people.",
      lienCarte: "Read the Nexus case study",
    },
    {
      slug: "coory",
      categorie: "Platform · Coach workspace",
      nom: "Coory",
      accroche: "A coach’s whole job, in one tool.",
      description:
        "GLB Coaching, a Brussels-based sports coach, came up with the idea, and we are building it for him. Coory brings together his athletes, programmes, calendar and payments, with an AI assistant to help him every day. The coach workspace is in beta: he uses it daily and his feedback shapes what comes next. In time, GLB Coaching wants to offer Coory to other coaches, internationally and on the app stores.",
      fait: "coach workspace on desktop and mobile, AI assistant",
      statut: "coach workspace in beta, in development",
      lienCarte: "Read the Coory case study",
    },
  ],
  sites: {
    titre: {
      prefix: "Websites for",
      rotating: ["non-profits.", "shops.", "communities.", "companies."],
      full: "Websites for non-profits, shops, communities and companies.",
      fullEnd: "non-profits, shops, communities and companies.",
    },
    items: [
      {
        nom: "Bâtisseurs d’Espoir",
        image: { src: "/images/realisations/batisseursdespoir.png", largeur: 1425, hauteur: 891, alt: "Home page of Bâtisseurs d’Espoir" },
        categorie: "Non-profit · Charity website",
        domaine: "batisseursdespoir.be",
        url: "https://batisseursdespoir.be/",
        description:
          "A non-profit that has been supporting vulnerable people in Belgium and Togo since 2008. The site presents its work and events, and makes donating easy.",
        fait: "website in four languages, project and event pages, donation journey",
      },
      {
        nom: "BEHYBRID Run Club",
        image: { src: "/images/realisations/behybridrunclub.png", largeur: 1425, hauteur: 891, alt: "Home page of BEHYBRID Run Club" },
        categorie: "Community · Club website",
        domaine: "behybridrunclub.com",
        url: "https://www.behybridrunclub.com/",
        description:
          "A Brussels run club that brings runners of every level together each week. A site that captures the club’s energy, with its calendar of runs.",
        fait: "web identity, club website, events calendar, newsletter",
      },
      {
        nom: "Baert Antiquités",
        image: { src: "/images/realisations/baert.png", largeur: 1425, hauteur: 891, alt: "Home page of Baert Antiquités" },
        categorie: "Shop · Brochure website",
        domaine: "baert-antiquites.be",
        url: "https://www.baert-antiquites.be/",
        description:
          "An antiques dealer specialising in valuing and buying antiques in Belgium. The site showcases its expertise and lets visitors request a valuation online.",
        fait: "bilingual FR/NL website, online valuation requests, content optimised for Google",
      },
      {
        nom: "Group Cleaning & Services",
        image: { src: "/images/realisations/groupservices.png", largeur: 1425, hauteur: 891, alt: "Home page of Group Cleaning & Services" },
        categorie: "Company · Services website",
        domaine: "groupservices.be",
        url: "https://www.groupservices.be/fr/",
        description:
          "A professional cleaning company. Each service has its own page and a detailed quote form: surface area, frequency and timing.",
        fait: "the whole website, from design to development, copywriting included: service pages, quote forms, multilingual site",
      },
    ],
  },
  declaration:
    "Behind every project is a *team* that works differently today. We don’t hand over a file and disappear: we *set it up,* we *explain it* and we’re still there when the tool needs to evolve.",
  appel: {
    titreAvant: "What if your project were",
    accent: "the next one",
    titreApres: "?",
    texte:
      "Software, a website, an app, an AI agent or tools to connect: describe your project in one sentence and we’ll talk it through on a 30-minute call.",
  },
};

const ARIANE = { libelle: "Breadcrumb", realisations: "Work" };

export const nexus: EtudeDeCas = {
  slug: "nexus",
  nom: "Nexus",
  meta: {
    title: "Nexus, AI-powered sales prospecting software · Synode Agency",
    description:
      "Nexus, Synode’s prospecting software: company research, AI qualification and a drafted first message, with every message approved by a person.",
  },
  hero: {
    ariane: ARIANE,
    lignes: ["Our sales prospecting,", "*powered by AI.*"],
    texte:
      "Nexus is the software we use every day to find new clients. It handles the research and qualification, and prepares a relevant first approach.",
    illustration: "Animated demo of Nexus on desktop and mobile",
    apercu: "Nexus on desktop and mobile: the prospecting overview, with the number of companies found, qualified and contacted, and their breakdown by status.",
  },
  contexte: {
    etiquette: "The context",
    texte:
      "A sales team spends hours looking for companies, understanding what they do and deciding who to contact. We built Nexus to do this *research* and *qualification* for us, and to prepare a *first* *approach* tailored to each company.",
  },
  enBref: {
    etiquette: "At a glance",
    lignes: [
      { libelle: "Use", valeur: "Synode’s B2B prospecting" },
      { libelle: "Area", valeur: "Brussels and Belgium" },
      { libelle: "Sources", valeur: "Public business information" },
      { libelle: "Artificial intelligence", valeur: "Analysis and drafting, every message approved by a person" },
    ],
  },
  construit: {
    titre: "What we *built.*",
    lignes: [
      {
        titre: "Company research",
        texte: "Finding companies whose business matches our solutions, using public business sources.",
      },
      {
        titre: "AI qualification",
        texte: "Gathering useful information, understanding what each company does and giving it a relevance score.",
      },
      {
        titre: "First contact, prepared",
        texte: "A personalised message drafted for each qualified company, ready to be reviewed.",
      },
      {
        titre: "Pipeline tracking",
        texte: "An overview of the whole journey, from discovery to first contact, with calls and follow-ups.",
      },
    ],
  },
  ecrans: {
    principale: {
      image: { src: "/images/realisations/nexus-desk-discovery.png", largeur: 2000, hauteur: 1032, alt: "Discovery screen in Nexus" },
      titre: "Discovery.",
      texte: "Searches run on demand or on a schedule, and you can watch the processing queue live.",
    },
    telephone: {
      etiquette: "On mobile",
      titre: "The same tool, *everywhere.*",
      texte: "Prospecting can be run from a phone too: leads, their status and the whole menu stay within reach.",
      legendes: [
        { titre: "Leads.", texte: "Every company with its score and status." },
        { titre: "Menu.", texte: "Every step, from discovery to errors." },
      ],
      images: [
        { src: "/images/realisations/nexus-phone-leads.png", largeur: 622, hauteur: 1247, alt: "Nexus leads on mobile" },
        { src: "/images/realisations/nexus-phone-menu.png", largeur: 622, hauteur: 1247, alt: "Nexus menu on mobile" },
      ],
    },
    escalier: [
      {
        image: { src: "/images/realisations/nexus-desk-leads.png", largeur: 2000, hauteur: 1036, alt: "List of leads in Nexus" },
        titre: "Leads.",
        texte: "The companies found, with their contact, ICP score and status, in one table.",
      },
      {
        image: { src: "/images/realisations/nexus-desk-appels.png", largeur: 2000, hauteur: 1031, alt: "Calls screen in Nexus" },
        titre: "Calls.",
        texte: "The best leads first, and one click records the outcome of the call.",
      },
    ],
  },
  demo: {
    etiquette: "A demo preview",
    titre: "A tool we *keep for ourselves.*",
    texte:
      "Nexus is our own prospecting software: we use it for our business and it is not for sale. The demo shows it with fictitious companies and people, and nothing in it is ever actually sent. We can, however, design a similar custom solution for your sales team.",
    bouton: "Open the demo",
    nouvelOnglet: "(new tab)",
    lien: "https://demo.nexus.synode-agency.tech/",
  },
  ia: {
    lignes: ["AI analyses,", "*a person approves.*"],
    texte:
      "AI analyses and summarises the public information gathered about each company. It helps us understand what the company does, spot possible needs and prepare the first message.",
    citation: "A person always approves the decision to contact a company, and every message that goes out.",
  },
  objectifs: {
    titre: "What we are *aiming for.*",
    note: "These are goals, not measured results: nothing will be published until it has been measured in real-world conditions.",
    items: [
      "Spend less time preparing each first contact.",
      "Find the right companies and contacts faster.",
      "Avoid contacting companies where our work wouldn’t make sense.",
    ],
  },
  appel: {
    titreAvant: "A prospecting tool for",
    accent: "your\u00a0team",
    titreApres: "?",
    texte:
      "Your criteria, your sources, your CRM: describe how you prospect in one sentence and on a 30-minute call we’ll tell you what a custom tool could do.",
  },
  suivant: { libelle: "Next project", slug: "coory", nom: "Coory" },
};

export const coory: EtudeDeCas = {
  slug: "coory",
  nom: "Coory",
  meta: {
    title: "Coory, a coaching platform with an AI assistant · Synode Agency",
    description:
      "Coory, GLB Coaching’s coach workspace built by Synode: athletes, programmes, calendar and payments in one place, with an AI assistant the coach approves.",
  },
  hero: {
    ariane: ARIANE,
    lignes: ["A coach’s whole job,", "*in one tool.*"],
    texte:
      "The idea came from GLB Coaching, a sports coach in Brussels, and we are building it for him. The coach workspace brings together his athletes, programmes, calendar and payments, with an AI assistant to help him every day. It is currently in beta.",
    illustration: "Animated demo of Coory on desktop and mobile",
    apercu: "Coory on desktop and mobile: the coach’s task list and the AI assistant that has just created a 12-week running programme.",
  },
  contexte: {
    etiquette: "The context",
    texte:
      "The coach built his programmes in *spreadsheets,* copied exercises, paces and loads by hand, then exported each programme to PDF. His sessions, athletes and payments lived in separate tools. GLB Coaching came up with Coory to bring all this work into *a* *single* *app,* with AI to save him time.",
  },
  enBref: {
    etiquette: "At a glance",
    lignes: [
      { libelle: "Project owner", valeur: "GLB Coaching, Brussels" },
      { libelle: "Status", valeur: "Coach workspace in beta" },
      { libelle: "Disciplines", valeur: "Strength, running, Hyrox, hybrid" },
      { libelle: "Used on", valeur: "Desktop and mobile" },
      { libelle: "Artificial intelligence", valeur: "Coach-approved assistant" },
    ],
  },
  construit: {
    titre: "What we *built.*",
    lignes: [
      {
        titre: "Athlete profiles",
        texte: "Goals, availability, pace and load benchmarks, history: everything you need to know about each athlete.",
      },
      {
        titre: "Training programmes",
        texte: "Strength, running, Hyrox or hybrid, built from templates and handed to the athlete as a PDF.",
      },
      {
        titre: "Coach calendar",
        texte: "One-to-one sessions, group sessions and appointments, several a day if needed.",
      },
      {
        titre: "Payments and accounting",
        texte: "Payments received, amounts due, expenses and daily tasks, all tracked in one place.",
      },
    ],
  },
  ecrans: {
    principale: {
      image: { src: "/images/realisations/coory-dashboard.png", largeur: 2000, hauteur: 1038, alt: "Coory dashboard" },
      titre: "Dashboard.",
      texte: "The next session, tasks, this week’s payments and upcoming sessions, at a glance.",
    },
    telephone: {
      etiquette: "On mobile",
      titre: "The same app, *in your pocket.*",
      texte: "Between sessions, the coach checks his week and his accounts without opening his laptop.",
      legendes: [
        { titre: "Calendar.", texte: "The week, session by session." },
        { titre: "Accounting.", texte: "Income, expenses and the month’s net result." },
      ],
      images: [
        { src: "/images/realisations/coory-phone-agenda.png", largeur: 622, hauteur: 1247, alt: "Coory calendar on mobile" },
        { src: "/images/realisations/coory-phone-compta.png", largeur: 622, hauteur: 1247, alt: "Coory accounting on mobile" },
      ],
    },
    escalier: [
      {
        image: { src: "/images/realisations/coory-programme.png", largeur: 2000, hauteur: 1039, alt: "Training programme in Coory" },
        titre: "Programmes.",
        texte: "A 12-week programme organised in phases, built session by session and exported to PDF.",
      },
      {
        image: { src: "/images/realisations/coory-assistant.png", largeur: 2000, hauteur: 1038, alt: "Coory AI assistant" },
        titre: "AI assistant.",
        texte: "“I suggest, you decide”: the assistant prepares sessions, programmes and tasks, and the coach approves.",
      },
    ],
  },
  demo: {
    etiquette: "Live demo",
    titre: "Try Coory *for yourself.*",
    texte: "A shared demo account, AI assistant included. Coory is currently available in French only. Don’t enter any real data: everything is reset every night.",
    bouton: "Open the demo",
    nouvelOnglet: "(new tab)",
    lien: "coory",
    identifiants: { adresse: "Email:", motDePasse: "Password:" },
  },
  ia: {
    lignes: ["An AI that suggests,", "*the coach decides.*"],
    texte:
      "The assistant helps the coach with everyday tasks: adding a session to the calendar, creating a task, finding information or drafting a programme from a simple request.",
    citation: "Every action the assistant prepares is reviewed and approved by the coach before it is saved.",
  },
  objectifs: {
    titre: "What Coory *changes for the coach.*",
    note: "Coory is a big app, still in development. GLB Coaching uses the beta every day and his feedback shapes what comes next. Figures will be published once they have been measured.",
    items: [
      "Less time spent copying programmes and exporting PDFs.",
      "The whole business in one place: athletes, sessions, payments.",
      "In time, an app GLB Coaching can offer to other coaches, internationally and on the app stores.",
    ],
  },
  appel: {
    titreAvant: "A similar platform for",
    accent: "your\u00a0business",
    titreApres: "?",
    texte:
      "A gym, a club or a coaching business that wants to run everything from one place: describe what you need in one sentence and we’ll talk it through on a 30-minute call.",
  },
  suivant: { libelle: "Previous project", slug: "nexus", nom: "Nexus" },
};

export const etudes = [nexus, coory] as const;
