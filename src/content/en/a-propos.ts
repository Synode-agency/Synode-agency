import type { PageAPropos } from "../a-propos-types";

/**
 * THE ABOUT PAGE IN ENGLISH (29/11/2026): the same substance as the French
 * page. A passage between asterisks is in colour.
 */
export const aPropos: PageAPropos = {
  meta: {
    title: "About · Software development & AI in Brussels · Synode Agency",
    description:
      "Synode is a software development and AI agency founded in Brussels in 2026 by two developers. We design, build and maintain every solution ourselves.",
  },
  hero: {
    lignes: ["Connected neurons", "*working on your projects.*"],
    texte:
      "Synode is a software development and AI agency founded in Brussels in 2026 by two passionate developers. We design, build and maintain every solution ourselves. We work in French and English, and we come to you to understand your business.",
  },
  histoire: {
    etiquette: "Our story",
    date: ["Founded in 2026", "in Brussels"],
    texte:
      "It all started with a conversation between two friends, both developers. As we talked about technology and our work, one thing became clear: many companies have the same problems. Tools that aren’t connected, no dedicated software, processes done by hand and a website that doesn’t reflect who they are. That’s where the idea of bringing our *neurons* together to form a *strong node* came from: Synode, a blend of *synapse* and *node.*",
  },
  fondateurs: {
    titre: "The people who build *your tools.*",
    phrase: "From the first call to ongoing support, you deal directly with the two founders. They are the ones who design and develop your project.",
    personnes: [
      {
        prenom: "Antonino",
        nom: "Lo Bianco",
        photo: { src: "/equipe/AntoEquipe.webp", largeur: 1100, hauteur: 1100, position: "50% 18%" },
        alt: "Antonino Lo Bianco, co-founder of Synode",
        role: "Co-founder · Software, mobile app & website developer",
        texte:
          "Antonino builds our clients’ software, mobile apps and websites. He starts with your processes and delivers a solution that fits into your environment.",
      },
      {
        prenom: "Killian",
        nom: "Schoebben",
        photo: { src: "/equipe/KillianEquipe.webp", largeur: 1100, hauteur: 971, position: "50% 12%" },
        alt: "Killian Schoebben, co-founder of Synode",
        role: "Co-founder · Software developer, AI agents, automation & data",
        texte:
          "Killian builds software, designs AI agents, automates repetitive tasks and puts your data to work in useful dashboards. He turns the need defined during scoping into a tested solution tailored to your business.",
      },
    ],
  },
  principes: {
    titre: ["What guides", "*every project.*"],
    texte: "Four principles we stick to, from the first call to ongoing support, whatever the size of the project.",
    items: [
      {
        titre: "Your business comes first.",
        sousTitre: "Not an off-the-shelf solution.",
        texte:
          "Software, AI, connected tools or a website: we begin by understanding your trade, your tools and your clients, then choose what will really help you.",
      },
      {
        titre: "Custom-built, made to last.",
        sousTitre: "Robust, secure and ready to evolve.",
        texte: "Every piece of software, app or website is designed to grow with you, with technical choices explained simply.",
      },
      {
        titre: "Everything is in writing before we start.",
        sousTitre: "What we build, the timeline, the price.",
        texte: "Scoping, paid and then deducted from the project, sets everything out in writing. You approve it before the first line of code is written, and every change is quoted separately.",
      },
      {
        titre: "We stick around.",
        sousTitre: "Launch, training and ongoing support.",
        texte: "We install the solution, train your team and stay easy to reach. Maintenance continues by subscription, and each new feature gets its own quote.",
      },
    ],
  },
  metiers: {
    titre: {
      prefix: "Four specialisms for",
      rotating: ["your software.", "your AI.", "your tools.", "your website."],
      full: "Four specialisms for your software, your AI, your tools and your website.",
      fullEnd: "your software, your AI, your tools and your website.",
    },
    etiquette: "What we do",
    lien: "Explore",
    items: [
      { service: "software", titre: "Software development", texte: "Custom software for desktop, the web or as SaaS." },
      {
        service: "ai",
        titre: "Artificial intelligence & automation",
        texte: "AI agents that sort, draft and reply, with limited access and human approval at the level you choose.",
      },
      {
        service: "connect",
        titre: "Integration & connected systems",
        texte: "Your tools connected to each other: CRM, ERP, invoicing, with documented flows.",
      },
      {
        service: "web",
        titre: "Websites & mobile apps",
        texte: "Polished websites and iPhone and Android apps, built to last.",
      },
    ],
  },
  engagement:
    "When you call Synode, you talk to *the people who build.* No middleman between you and the code: the two founders stay with your project from the first call to launch, and *beyond.*",
  confiance: "Clients who trust us",
  appel: {
    titreAvant: "What if we built",
    accent: "your next project",
    titreApres: "?",
    texte: "Software, an app, a website or AI: describe your project in one sentence and we’ll talk it through on a 30-minute call.",
  },
};
